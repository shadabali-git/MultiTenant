import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class LoginTenantUserDto {
    @IsNotEmpty()
    tenant_slug: string;

    @IsEmail()
    email: string;

    @MinLength(6)
    password: string;
}
