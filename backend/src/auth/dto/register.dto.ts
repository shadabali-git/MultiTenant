import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class RegisterDto {

    @IsEmail()
    email: string;

    @IsNotEmpty()
    business_name: string;

    @IsNotEmpty()
    slug: string;

    @MinLength(6)
    password: string;

    updated_at: Date;
}