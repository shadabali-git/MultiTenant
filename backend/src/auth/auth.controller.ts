import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterPlatformDto } from './dto/register-platform.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('platform/register')
    async registerPlatform(@Body() dto: RegisterPlatformDto) {
        return this.authService.registerPlatform(dto);
    }

    @Post('platform/create-workspace')
    async createAdditionalWorkspace(
        @Body()
        dto: RegisterPlatformDto & {
            plan_name?: string;
            price_paid?: number;
        },
    ) {
        return this.authService.createAdditionalWorkspace(dto);
    }

    @Post('platform/verify-email')
    async verifyEmail(@Body() body: { userId: string; otp: string }) {
        return this.authService.verifyEmail(body);
    }

    @Post('platform/login')
    async loginPlatform(@Body() dto: LoginDto) {
        return this.authService.loginPlatform(dto);
    }

    @Post('platform/select-workspace')
    async selectWorkspace(
        @Body() body: { selectionToken: string; workspaceId: string },
    ) {
        return this.authService.selectWorkspace(body);
    }

    @Post('platform/forgot-password')
    async forgotPassword(@Body() body: { email: string }) {
        return this.authService.forgotPassword(body.email);
    }

    @Post('platform/reset-password')
    async resetPassword(
        @Body() dto: { email: string; otp: string; newPassword: string },
    ) {
        return this.authService.resetPassword(dto);
    }
}