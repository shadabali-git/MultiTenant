import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { RegisterPlatformDto } from './dto/register-platform.dto';
import { LoginDto } from './dto/login.dto';
import { RegisterTenantUserDto } from './dto/register-tenant-user.dto';
import { LoginTenantUserDto } from './dto/login-tenant-user.dto';
import { generateOtp } from './utils/otp.util';
import { RedisService } from 'src/redis/redis.service';
import { EmailService } from 'src/email/email.service';
import { UnauthorizedException, NotFoundException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

const SALT_ROUNDS = 12;

@Injectable()
export class AuthService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly redisService: RedisService,
        private readonly emailService: EmailService,
        private readonly jwtService: JwtService,
    ) {}

    // ==========================================
    // 1. PLATFORM USER (BUSINESS OWNER) AUTH
    // ==========================================

    async registerPlatform(dto: RegisterPlatformDto) {
        const passwordHash = await bcrypt.hash(dto.password, SALT_ROUNDS);

        try {
            const user = await this.prisma.platformUser.create({
                data: {
                    email: dto.email.toLowerCase().trim(),
                    business_name: dto.business_name,
                    slug: dto.slug.toLowerCase().trim(),
                    business_type: dto.business_type,
                    password_hash: passwordHash,
                },
            });

            // Create default subscription & feature flags
            let defaultFeatures = {};
            if (dto.business_type === 'SCHOOL') {
                defaultFeatures = { has_static_site: true, has_erp: false, can_issue_admit_cards: false };
            } else if (dto.business_type === 'GYM') {
                defaultFeatures = { has_static_site: true, has_attendance: true };
            } else if (dto.business_type === 'ECOMMERCE') {
                defaultFeatures = { has_storefront: true, max_products: 50 };
            }

            const endDate = new Date();
            endDate.setDate(endDate.getDate() + 14); // 14-day trial

            await this.prisma.subscription.create({
                data: {
                    platform_user_id: user.id,
                    plan_name: dto.plan_name || `${dto.business_type}_TRIAL`,
                    status: 'TRIALING',
                    price_paid: dto.price_paid || 0,
                    billing_cycle: 'MONTHLY',
                    features: defaultFeatures,
                    end_date: endDate,
                },
            });

            const otp = generateOtp();
            await this.redisService.set(`verify:${user.id}`, otp, 300);
            await this.emailService.sendOtp(user.email, otp);

            return {
                message: "Business owner registered successfully. OTP sent to email for verification.",
                userId: user.id,
            };
        } catch (error) {
            // if (error? === 'P2002') {
            //     throw new ConflictException("Email or Business Slug already exists.");
            // }
            throw error;
        }
    }

    async verifyEmail({ userId, otp }: { userId: string; otp: string }) {
        const key = `verify:${userId}`;
        const storedOtp = await this.redisService.get(key);
        if (!storedOtp) {
            throw new UnauthorizedException("OTP expired or invalid");
        }
        if (storedOtp !== otp) {
            throw new UnauthorizedException("Invalid OTP");
        }

        await this.prisma.platformUser.update({
            where: { id: userId },
            data: { is_verified: true },
        });
        await this.redisService.del(key);
        return { message: "Email verified successfully" };
    }

    async loginPlatform(dto: LoginDto) {
        const user = await this.prisma.platformUser.findUnique({
            where: { email: dto.email.toLowerCase().trim() },
            include: { Subscription: true },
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

        const payload = {
            sub: user.id,
            email: user.email,
            slug: user.slug,
            role: 'PLATFORM_ADMIN',
            vertical: user.business_type,
        };

        const accessToken = this.jwtService.sign(payload);
        const refreshToken = require('crypto').randomBytes(40).toString('hex');
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + 7);

        await this.prisma.platformSession.create({
            data: {
                platform_user_id: user.id,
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
                business_name: user.business_name,
                slug: user.slug,
                vertical: user.business_type,
                subscription: user.Subscription,
            },
        };
    }

    // ==========================================
    // 2. TENANT END-USER (STUDENT, MEMBER, BUYER) AUTH
    // ==========================================

    async registerTenantUser(dto: RegisterTenantUserDto) {
        // 1. Resolve Tenant by slug
        const tenant = await this.prisma.platformUser.findUnique({
            where: { slug: dto.tenant_slug.toLowerCase().trim() },
        });

        if (!tenant) {
            throw new NotFoundException(`Tenant with slug '${dto.tenant_slug}' not found.`);
        }

        const passwordHash = await bcrypt.hash(dto.password, SALT_ROUNDS);

        try {
            const tenantUser = await this.prisma.tenantUser.create({
                data: {
                    tenant_id: tenant.id,
                    email: dto.email.toLowerCase().trim(),
                    password_hash: passwordHash,
                    full_name: dto.full_name,
                    role: dto.role,
                    email_verified: true, // Auto-verify or implement tenant OTP if desired
                },
            });

            return {
                message: `Successfully registered under tenant '${tenant.business_name}'.`,
                userId: tenantUser.id,
                tenant_slug: tenant.slug,
            };
        } catch (error) {
            // if (error?.code === 'P2002') {
            //     throw new ConflictException("Email already registered under this tenant.");
            // }
            throw error;
        }
    }

    async loginTenantUser(dto: LoginTenantUserDto) {
        // 1. Resolve Tenant by slug
        const tenant = await this.prisma.platformUser.findUnique({
            where: { slug: dto.tenant_slug.toLowerCase().trim() },
        });

        if (!tenant) {
            throw new NotFoundException(`Tenant with slug '${dto.tenant_slug}' not found.`);
        }

        // 2. Find TenantUser by tenant_id & email
        const tenantUser = await this.prisma.tenantUser.findUnique({
            where: {
                tenant_id_email: {
                    tenant_id: tenant.id,
                    email: dto.email.toLowerCase().trim(),
                },
            },
        });

        if (!tenantUser || !tenantUser.is_active) {
            throw new UnauthorizedException("Invalid credentials or user inactive in this tenant.");
        }

        const isPasswordValid = await bcrypt.compare(dto.password, tenantUser.password_hash);
        if (!isPasswordValid) {
            throw new UnauthorizedException("Invalid credentials");
        }

        const payload = {
            sub: tenantUser.id,
            tenant_id: tenant.id,
            tenant_slug: tenant.slug,
            email: tenantUser.email,
            role: tenantUser.role,
        };

        const accessToken = this.jwtService.sign(payload);

        return {
            message: `Login successful for tenant '${tenant.business_name}'`,
            access_token: accessToken,
            user: {
                id: tenantUser.id,
                email: tenantUser.email,
                full_name: tenantUser.full_name,
                role: tenantUser.role,
                tenant_slug: tenant.slug,
            },
        };
    }
}
