import { Controller, Get, Patch, Param, Body } from '@nestjs/common';
import { TenantAdminService } from './tenant-admin.service';

@Controller('tenant-admin')
export class TenantAdminController {
  constructor(private readonly tenantAdminService: TenantAdminService) {}

  @Get(':platformUserId')
  async getTenantDashboard(@Param('platformUserId') platformUserId: string) {
    return this.tenantAdminService.getTenantDashboard(platformUserId);
  }

  @Patch(':platformUserId/features')
  async updateFeatures(
    @Param('platformUserId') platformUserId: string,
    @Body() body: { features: any },
  ) {
    return this.tenantAdminService.updateFeatures(platformUserId, body.features);
  }

  @Patch(':platformUserId/subscription')
  async updateSubscription(
    @Param('platformUserId') platformUserId: string,
    @Body() body: { plan_name: string; price_paid: number; billing_cycle: string },
  ) {
    return this.tenantAdminService.updateSubscription(platformUserId, body);
  }
}
