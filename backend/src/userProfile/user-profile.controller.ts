import { Controller, Get, Put, Param, Body } from '@nestjs/common';
import { UserProfileService } from './user-profile.service';

@Controller('tenant-users/:tenantUserId/profile')
export class UserProfileController {
  constructor(private readonly userProfileService: UserProfileService) {}

  @Get()
  async getProfile(@Param('tenantUserId') tenantUserId: string) {
    return this.userProfileService.getProfile(tenantUserId);
  }

  @Put()
  async upsertProfile(
    @Param('tenantUserId') tenantUserId: string,
    @Body() body: { avatar_url?: string; phone?: string; address?: string; metadata?: any },
  ) {
    return this.userProfileService.upsertProfile(tenantUserId, body);
  }
}
