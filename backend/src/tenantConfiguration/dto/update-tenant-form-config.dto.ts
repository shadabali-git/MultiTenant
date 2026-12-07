import { IsOptional, IsBoolean, IsArray } from 'class-validator';

export class UpdateTenantFormConfigDto {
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
