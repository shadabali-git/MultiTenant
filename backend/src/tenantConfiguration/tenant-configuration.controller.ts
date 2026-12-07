import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  UseGuards,
} from '@nestjs/common';
import { TenantConfigurationService } from './tenant-configuration.service';
import { CreateTenantConfigurationDto } from './dto/create-tenant-configuration.dto';
import { UpdateTenantWebsiteDto } from './dto/update-tenant-website.dto';
import { UpdateTenantFormConfigDto } from './dto/update-tenant-form-config.dto';
import { PlatformJwtOwnershipGuard } from './guards/platform-jwt-ownership.guard';

@Controller('platform/workspaces/:workspaceId/configuration')
@UseGuards(PlatformJwtOwnershipGuard)
export class TenantConfigurationController {
  constructor(
    private readonly tenantConfigurationService: TenantConfigurationService,
  ) {}

  @Post()
  async createConfiguration(
    @Param('workspaceId') workspaceId: string,
    @Body() dto: CreateTenantConfigurationDto,
  ) {
     return this.tenantConfigurationService.createConfiguration(workspaceId, dto);
  }

  @Get()
  async getConfiguration(@Param('workspaceId') workspaceId: string) {
    return this.tenantConfigurationService.getConfiguration(workspaceId);
  }

  @Patch('website')
  async updateWebsite(
    @Param('workspaceId') workspaceId: string,
    @Body() dto: UpdateTenantWebsiteDto,
  ) {
    return this.tenantConfigurationService.updateWebsite(workspaceId, dto);
  }

  @Patch('forms')
  async updateFormConfig(
    @Param('workspaceId') workspaceId: string,
    @Body() dto: UpdateTenantFormConfigDto,
  ) {
    return this.tenantConfigurationService.updateFormConfig(workspaceId, dto);
  }
}
