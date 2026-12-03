import { Controller, Get, Post, Delete, Param, Body } from '@nestjs/common';
import { RbacService } from './rbac.service';

@Controller('rbac/:tenantId')
export class RbacController {
  constructor(private readonly rbacService: RbacService) {}

  @Get('roles')
  async getRoles(@Param('tenantId') tenantId: string) {
    return this.rbacService.getRoles(tenantId);
  }

  @Post('roles')
  async createRole(
    @Param('tenantId') tenantId: string,
    @Body() body: { name: string; permissions: any },
  ) {
    return this.rbacService.createRole(tenantId, body);
  }

  @Delete('roles/:roleId')
  async deleteRole(@Param('roleId') roleId: string) {
    return this.rbacService.deleteRole(roleId);
  }

  @Get('permissions')
  async getPermissions(@Param('tenantId') tenantId: string) {
    return this.rbacService.getPermissions(tenantId);
  }

  @Post('permissions')
  async createPermission(
    @Param('tenantId') tenantId: string,
    @Body() body: { name: string; description?: string },
  ) {
    return this.rbacService.createPermission(tenantId, body);
  }

  @Delete('permissions/:permissionId')
  async deletePermission(@Param('permissionId') permissionId: string) {
    return this.rbacService.deletePermission(permissionId);
  }
}
