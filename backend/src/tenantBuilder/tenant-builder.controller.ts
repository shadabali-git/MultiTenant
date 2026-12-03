import { Controller, Get, Put, Param, Body } from '@nestjs/common';
import { TenantBuilderService } from './tenant-builder.service';

@Controller('tenant-builder/:tenantId')
export class TenantBuilderController {
  constructor(private readonly tenantBuilderService: TenantBuilderService) {}

  @Get('form-config')
  async getFormConfig(@Param('tenantId') tenantId: string) {
    return this.tenantBuilderService.getFormConfig(tenantId);
  }

  @Put('form-config')
  async upsertFormConfig(
    @Param('tenantId') tenantId: string,
    @Body() body: { login_fields: any; register_fields: any; is_customized?: boolean },
  ) {
    return this.tenantBuilderService.upsertFormConfig(tenantId, body);
  }

  @Get('website')
  async getWebsite(@Param('tenantId') tenantId: string) {
    return this.tenantBuilderService.getWebsite(tenantId);
  }

  @Put('website')
  async upsertWebsite(
    @Param('tenantId') tenantId: string,
    @Body() body: { domain?: string; theme_config: any; pages_content: any; is_published?: boolean },
  ) {
    return this.tenantBuilderService.upsertWebsite(tenantId, body);
  }
}
