import { IsOptional, IsString, IsBoolean, IsObject, IsArray } from 'class-validator';

export class UpdateTenantWebsiteDto {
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
}
