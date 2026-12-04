import { Controller, Get, Patch, Param, Body } from '@nestjs/common';
import { TenantAdminService } from './tenant-admin.service';

@Controller('tenant-admin')
export class TenantAdminController {
  constructor(private readonly tenantAdminService: TenantAdminService) {}

  @Get(':platformUserId')
  async getTenantDashboard(@Param('platformUserId') platformUserId: string) {
    return this.tenantAdminService.getTenantDashboard(platformUserId);
  }

  @Get(':platformUserId/subscription')
  async getSubscription(@Param('platformUserId') platformUserId: string) {
    return this.tenantAdminService.getSubscription(platformUserId);
  }

  @Patch(':platformUserId/subscription')
  async updateSubscription(
    @Param('platformUserId') platformUserId: string,
    @Body() body: { plan_name: string; price_paid: number; billing_cycle: string },
  ) {
    return this.tenantAdminService.updateSubscription(platformUserId, body);
  }

  @Patch(':platformUserId/subscription/cancel')
  async cancelSubscription(@Param('platformUserId') platformUserId: string) {
    return this.tenantAdminService.cancelSubscription(platformUserId);
  }

  @Patch(':platformUserId/features')
  async updateFeatures(
    @Param('platformUserId') platformUserId: string,
    @Body() body: { features: any },
  ) {
    return this.tenantAdminService.updateFeatures(platformUserId, body.features);
  }

  @Get(':platformUserId/features/:featureKey')
  async checkFeature(
    @Param('platformUserId') platformUserId: string,
    @Param('featureKey') featureKey: string,
  ) {
    return this.tenantAdminService.checkFeature(platformUserId, featureKey);
  }
}
