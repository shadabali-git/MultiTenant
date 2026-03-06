import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
@Controller('auth')
export class AuthController {

    constructor(private readonly authService: AuthService) { }

    @Post('register')
    async createUser(@Body() body : RegisterDto) {
        return this.authService.register(body);
    }
    @Post('verify-email')
    async verifyEmail(@Body('otp') otp: string) {
        // Implement email verification logic here
        return { message: `Email verified successfully` };
    }
}
