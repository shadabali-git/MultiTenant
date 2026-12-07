import { IsOptional, IsString, IsBoolean, IsObject, IsArray } from 'class-validator';

export class CreateTenantConfigurationDto {
  @IsOptional()
  @IsString()
  domain?: string;

  @IsOptional()
  @IsObject()
  theme_config?: Record<string, any>;

  @IsOptional()
  @IsArray()
  pages_content?: any[];

  @IsOptional()
  @IsBoolean()
  is_published?: boolean;

  @IsOptional()
  @IsArray()
  login_fields?: any[];

  @IsOptional()
  @IsArray()
  register_fields?: any[];

  @IsOptional()
  @IsBoolean()
  is_customized?: boolean;
}
