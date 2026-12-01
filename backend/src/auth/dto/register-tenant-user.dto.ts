import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class RegisterTenantUserDto {
    @IsNotEmpty()
    tenant_slug: string; // e.g. "st-xaviers"

    @IsEmail()
    email: string;

    @MinLength(6)
    password: string;

    @IsNotEmpty()
    full_name: string;

    @IsNotEmpty()
    role: string; // "STUDENT", "TEACHER", "MEMBER", "CUSTOMER"
}
