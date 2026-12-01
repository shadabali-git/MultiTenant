import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterPlatformDto } from './dto/register-platform.dto';
import { LoginDto } from './dto/login.dto';
import { RegisterTenantUserDto } from './dto/register-tenant-user.dto';
import { LoginTenantUserDto } from './dto/login-tenant-user.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    // ==========================================
    // PLATFORM BUSINESS OWNER ENDPOINTS
    // ==========================================

    @Post('platform/register')
    async registerPlatform(@Body() dto: RegisterPlatformDto) {
        return this.authService.registerPlatform(dto);
    }

    @Post('platform/verify-email')
    async verifyEmail(@Body() body: { userId: string; otp: string }) {
        return this.authService.verifyEmail(body);
    }

    @Post('platform/login')
    async loginPlatform(@Body() dto: LoginDto) {
        return this.authService.loginPlatform(dto);
    }

    // ==========================================
    // TENANT END-USER (STUDENT, MEMBER, BUYER) ENDPOINTS
    // ==========================================

    @Post('tenant/register')
    async registerTenantUser(@Body() dto: RegisterTenantUserDto) {
        return this.authService.registerTenantUser(dto);
    }

    @Post('tenant/login')
    async loginTenantUser(@Body() dto: LoginTenantUserDto) {
        return this.authService.loginTenantUser(dto);
    }
}
