import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { RegisterDto } from './dto/register.dto';
import { generateOtp } from './utils/otp.util';
import { RedisService } from 'src/redis/redis.service';
import { EmailService } from 'src/email/email.service';

@Injectable()
export class AuthService {

    constructor(
        private readonly prisma: PrismaService,
        private readonly redisService: RedisService,
        private readonly emailService: EmailService) { }
    async register(dto: RegisterDto) {

        const existing = await this.prisma.platformUser.findUnique({
            where: { email: dto.email }
        });

        if (existing) {
            throw new Error("Email already exists");
        }

        const passwordHash = await bcrypt.hash(dto.password, 10);

        const user = await this.prisma.platformUser.create({
            data: {
                email: dto.email,
                business_name: dto.business_name,
                slug: dto.slug,
                password_hash: passwordHash,
                updated_at: new Date()
            }
        });
        const otp = generateOtp();

        await this.redisService.set(
            `verify:${user.id}`,
            otp,
            300
        );

        await this.emailService.sendOtp(user.email, otp);

        return {
            message: "User created. Verify OTP sent to email"
        };
    }
    async verifyEmail(otp: string) {

    }
}
