import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsNumber, MinLength } from 'class-validator';

export enum VerticalType {
    SCHOOL = 'SCHOOL',
    GYM = 'GYM',
    ECOMMERCE = 'ECOMMERCE',
}


export class RegisterPlatformDto {
    @IsEmail()
    email: string;

    @IsNotEmpty()
    business_name: string;

    @IsNotEmpty()
    slug: string;

    @IsEnum(VerticalType)
    business_type: VerticalType;

    @MinLength(6)
    password: string;

    @IsOptional()
    plan_name?: string;

    @IsOptional()
    @IsNumber()
    price_paid?: number;
}
