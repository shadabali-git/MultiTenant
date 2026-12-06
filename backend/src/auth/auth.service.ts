import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { RegisterPlatformDto } from './dto/register-platform.dto';
import { LoginDto } from './dto/login.dto';
import { generateOtp } from './utils/otp.util';
import { RedisService } from 'src/redis/redis.service';
import { EmailService } from 'src/email/email.service';
import { UnauthorizedException, NotFoundException, Injectable, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as crypto from 'crypto';

const SALT_ROUNDS = 12;

@Injectable()
export class AuthService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly redisService: RedisService,
        private readonly emailService: EmailService,
        private readonly jwtService: JwtService,
    ) { }

    // ==========================================
    // 1. PLATFORM USER (BUSINESS OWNER) AUTH
    // ==========================================

    async registerPlatform(dto: RegisterPlatformDto) {
        const normalizedEmail = dto.email.toLowerCase().trim();
        const normalizedSlug = dto.slug.toLowerCase().trim();

        // Check if slug is already taken by an existing platform user
        const slugTaken = await this.prisma.platformUser.findUnique({
            where: { slug: normalizedSlug },
        });
        if (slugTaken) {
            throw new ConflictException("Business slug is already taken");
        }

        const passwordHash = await bcrypt.hash(dto.password, SALT_ROUNDS);

        try {
            const existingUser = await this.prisma.user.findFirst({
                where: {
                    email: normalizedEmail
                }
            });
            const isVerified = existingUser?.is_verified || false;

            if (existingUser && isVerified) {
                return {
                    message: "User with this email already exists Second workspace will be created for the same user.",
                    user: existingUser,
                    slug: dto.slug,
                    business_name: dto.business_name,
                    business_type: dto.business_type,
                    secondworkspace: true
                };
            }

            let user = existingUser;
            if (!user) {
                user = await this.prisma.user.create({
                    data: {
                        email: normalizedEmail,
                        password_hash: passwordHash,
                    },
                });
            } else {
                await this.prisma.user.update({
                    where: { id: user.id },
                    data: { password_hash: passwordHash },
                });
            }

            const otp = generateOtp();
            const pendingData = {
                otp,
                business_name: dto.business_name,
                slug: normalizedSlug,
                business_type: dto.business_type,
                plan_name: dto.plan_name,
                price_paid: dto.price_paid,
            };

            await this.redisService.set(`verify:${user.id}`, JSON.stringify(pendingData), 300);
            await this.emailService.sendOtp(user.email, otp);

            return {
                message: "Business owner registered successfully. OTP sent to email for verification.",
                userId: user.id,
            };
        } catch (error) {
            throw error;
        }
    }

    async verifyEmail({ userId, otp }: { userId: string; otp: string }) {
        const key = `verify:${userId}`;
        const rawData = await this.redisService.get(key);
        if (!rawData) {
            throw new UnauthorizedException("OTP expired or invalid");
        }

        let pendingData: {
            otp: string;
            business_name: string;
            slug: string;
            business_type: any;
            plan_name?: string;
            price_paid?: number;
        };
        try {
            pendingData = JSON.parse(rawData);
        } catch {
            throw new UnauthorizedException("OTP expired or invalid");
        }

        if (pendingData.otp !== otp) {
            throw new UnauthorizedException("Invalid OTP");
        }

        const slugTaken = await this.prisma.platformUser.findUnique({
            where: { slug: pendingData.slug },
        });
        if (slugTaken) {
            throw new ConflictException("Business slug is already taken");
        }

        const user = await this.prisma.user.findUnique({
            where: { id: userId },
        });
        if (!user) {
            throw new NotFoundException("User not found");
        }

        const workspace = await this.prisma.$transaction(async (tx) => {
            await tx.user.update({
                where: { id: userId },
                data: { is_verified: true },
            });

            const createdWorkspace = await tx.platformUser.create({
                data: {
                    business_name: pendingData.business_name,
                    slug: pendingData.slug,
                    business_type: pendingData.business_type,
                    user_id: user.id,
                },
            });

            let defaultFeatures = {};
            if (pendingData.business_type === 'SCHOOL') {
                defaultFeatures = { has_static_site: true, has_erp: false, can_issue_admit_cards: false };
            } else if (pendingData.business_type === 'GYM') {
                defaultFeatures = { has_static_site: true, has_attendance: true };
            } else if (pendingData.business_type === 'ECOMMERCE') {
                defaultFeatures = { has_storefront: true, max_products: 50 };
            }

            const endDate = new Date();
            endDate.setDate(endDate.getDate() + 14); // 14-day trial

            await tx.subscription.create({
                data: {
                    platform_user_id: createdWorkspace.id,
                    plan_name: pendingData.plan_name || `${pendingData.business_type}_TRIAL`,
                    status: 'TRIALING',
                    price_paid: pendingData.price_paid || 0,
                    billing_cycle: 'MONTHLY',
                    features: defaultFeatures,
                    end_date: endDate,
                },
            });

            return createdWorkspace;
        });

        await this.redisService.del(key);
        return {
            message: "Email verified successfully and workspace created",
            workspace: {
                id: workspace.id,
                business_name: workspace.business_name,
                slug: workspace.slug,
                business_type: workspace.business_type,
            }
        };
    }

    async loginPlatform(dto: LoginDto) {
        const user = await this.prisma.user.findFirst({
            where: { email: dto.email.toLowerCase().trim() }
        });

        if (!user) {
            throw new UnauthorizedException("Invalid credentials");
        }
        if (!user.is_verified) {
            throw new UnauthorizedException("Email not verified");
        }
        if (!user.is_active) {
            throw new UnauthorizedException("Account is disabled");
        }

        const isPasswordValid = await bcrypt.compare(dto.password, user.password_hash);
        if (!isPasswordValid) {
            throw new UnauthorizedException("Invalid credentials");
        }

        const workshops = await this.prisma.platformUser.findMany({
            where: { user_id: user.id },
            include: { Subscription: true },
        });

        if (!workshops || workshops.length === 0) {
            throw new UnauthorizedException("No workspace found for this user");
        }

        if (workshops.length > 1) {
            // 1. In loginPlatform when workshops.length > 1:
            const selectionToken = this.jwtService.sign(
                {
                    sub: user.id,
                    email: user.email,
                    purpose: 'WORKSPACE_SELECT',
                },
                { expiresIn: '5m' },
            );

            return {
                message: 'Multiple workspaces found. Please select one to login.',
                requiresWorkspaceSelection: true,
                selection_token: selectionToken,
                workspaces: workshops.map((ws) => ({
                    id: ws.id,
                    business_name: ws.business_name,
                    slug: ws.slug,
                    business_type: ws.business_type,
                    subscription: ws.Subscription,
                })),
            };

        }

        const workspace = workshops[0];

        const payload = {
            sub: user.id,
            workspaceId: workspace.id,
            email: user.email,
            slug: workspace.slug,
            role: 'PLATFORM_ADMIN',
            vertical: workspace.business_type,
        };

        const accessToken = this.jwtService.sign(payload);
        const refreshToken = crypto.randomBytes(40).toString('hex');
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + 7);

        await this.prisma.platformSession.create({
            data: {
                user_id: user.id,
                refresh_token: refreshToken,
                expires_at: expiresAt,
            },
        });

        return {
            message: "Login successful",
            access_token: accessToken,
            refresh_token: refreshToken,
            user: {
                id: user.id,
                email: user.email,
                workspace_id: workspace.id,
                business_name: workspace.business_name,
                slug: workspace.slug,
                vertical: workspace.business_type,
                subscription: workspace.Subscription,
            },
        };
    }

    async forgotPassword(email: string) {
        const user = await this.prisma.user.findFirst({
            where: { email: email.toLowerCase().trim() },
        });

        if (!user) {
            throw new NotFoundException("Platform user with this email not found");
        }

        const otp = generateOtp();
        await this.redisService.set(`forgot:${user.email}`, otp, 300);
        await this.emailService.sendOtp(user.email, otp);

        return { message: "Password reset OTP sent to email" };
    }

    async resetPassword(dto: { email: string; otp: string; newPassword: string }) {
        const email = dto.email.toLowerCase().trim();
        const key = `forgot:${email}`;
        const storedOtp = await this.redisService.get(key);

        if (!storedOtp) {
            throw new UnauthorizedException("OTP expired or invalid");
        }
        if (storedOtp !== dto.otp) {
            throw new UnauthorizedException("Invalid OTP");
        }

        const user = await this.prisma.user.findFirst({
            where: { email },
        });

        if (!user) {
            throw new NotFoundException("User not found");
        }

        const passwordHash = await bcrypt.hash(dto.newPassword, SALT_ROUNDS);

        await this.prisma.user.update({
            where: { id: user.id },
            data: { password_hash: passwordHash },
        });

        await this.redisService.del(key);

        return { message: "Password reset successfully" };
    }

    // 2. New method to complete login after workspace selection:
    async selectWorkspace(dto: { selectionToken: string; workspaceId: string }) {
        let decoded: { sub: string; email: string; purpose?: string };
        try {
            decoded = this.jwtService.verify(dto.selectionToken);
        } catch {
            throw new UnauthorizedException('Workspace selection token expired or invalid');
        }

        if (decoded.purpose !== 'WORKSPACE_SELECT') {
            throw new UnauthorizedException('Invalid token purpose');
        }

        const user = await this.prisma.user.findUnique({
            where: { id: decoded.sub },
        });

        if (!user || !user.is_verified || !user.is_active) {
            throw new UnauthorizedException('Account unavailable');
        }

        const workspace = await this.prisma.platformUser.findFirst({
            where: {
                id: dto.workspaceId,
                user_id: user.id,
            },
            include: { Subscription: true },
        });

        if (!workspace) {
            throw new UnauthorizedException('Workspace not found for this user');
        }

        const payload = {
            sub: user.id,
            workspaceId: workspace.id,
            email: user.email,
            slug: workspace.slug,
            role: 'PLATFORM_ADMIN',
            vertical: workspace.business_type,
        };

        const accessToken = this.jwtService.sign(payload);
        const refreshToken = crypto.randomBytes(40).toString('hex');
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + 7);

        await this.prisma.platformSession.create({
            data: {
                user_id: user.id,
                refresh_token: refreshToken,
                expires_at: expiresAt,
            },
        });

        return {
            message: 'Login successful',
            access_token: accessToken,
            refresh_token: refreshToken,
            user: {
                id: user.id,
                email: user.email,
                workspace_id: workspace.id,
                business_name: workspace.business_name,
                slug: workspace.slug,
                vertical: workspace.business_type,
                subscription: workspace.Subscription,
            },
        };
    }

    async createAdditionalWorkspace(dto: {
        email: string;
        password: string;
        business_name: string;
        slug: string;
        business_type: 'SCHOOL' | 'GYM' | 'ECOMMERCE';
        plan_name?: string;
        price_paid?: number;
    }) {
        const normalizedEmail = dto.email.toLowerCase().trim();
        const normalizedSlug = dto.slug.toLowerCase().trim();

        const user = await this.prisma.user.findUnique({
            where: { email: normalizedEmail },
        });

        if (!user) {
            throw new NotFoundException('User not found');
        }

        const isPasswordValid = await bcrypt.compare(dto.password, user.password_hash);
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const slugTaken = await this.prisma.platformUser.findUnique({
            where: { slug: normalizedSlug },
        });
        if (slugTaken) {
            throw new ConflictException('Business slug is already taken');
        }

        let defaultFeatures = {};
        if (dto.business_type === 'SCHOOL') {
            defaultFeatures = { has_static_site: true, has_erp: false, can_issue_admit_cards: false };
        } else if (dto.business_type === 'GYM') {
            defaultFeatures = { has_static_site: true, has_attendance: true };
        } else if (dto.business_type === 'ECOMMERCE') {
            defaultFeatures = { has_storefront: true, max_products: 50 };
        }

        const endDate = new Date();
        endDate.setDate(endDate.getDate() + 14);

        const workspace = await this.prisma.$transaction(async (tx) => {
            const createdWorkspace = await tx.platformUser.create({
                data: {
                    business_name: dto.business_name,
                    slug: normalizedSlug,
                    business_type: dto.business_type,
                    user_id: user.id,
                },
            });

            await tx.subscription.create({
                data: {
                    platform_user_id: createdWorkspace.id,
                    plan_name: dto.plan_name || `${dto.business_type}_TRIAL`,
                    status: 'TRIALING',
                    price_paid: dto.price_paid || 0,
                    billing_cycle: 'MONTHLY',
                    features: defaultFeatures,
                    end_date: endDate,
                },
            });

            return createdWorkspace;
        });

        return {
            message: 'Additional workspace created successfully.',
            workspace: {
                id: workspace.id,
                business_name: workspace.business_name,
                slug: workspace.slug,
                business_type: workspace.business_type,
            },
        };
    }

}