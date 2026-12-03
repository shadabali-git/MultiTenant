import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RbacService {
  constructor(private prisma: PrismaService) {}

  // --- ROLES ---
  async createRole(tenantId: string, dto: { name: string; permissions: any }) {
    return this.prisma.tenantRole.create({
      data: {
        tenant_id: tenantId,
        name: dto.name.toUpperCase().trim(),
        permissions: dto.permissions,
      },
    });
  }

  async getRoles(tenantId: string) {
    return this.prisma.tenantRole.findMany({
      where: { tenant_id: tenantId },
    });
  }

  async deleteRole(roleId: string) {
    return this.prisma.tenantRole.delete({
      where: { id: roleId },
    });
  }

  // --- PERMISSIONS ---
  async createPermission(tenantId: string, dto: { name: string; description?: string }) {
    return this.prisma.tenantPermission.create({
      data: {
        tenant_id: tenantId,
        name: dto.name.toLowerCase().trim(),
        description: dto.description,
      },
    });
  }

  async getPermissions(tenantId: string) {
    return this.prisma.tenantPermission.findMany({
      where: { tenant_id: tenantId },
    });
  }

  async deletePermission(permissionId: string) {
    return this.prisma.tenantPermission.delete({
      where: { id: permissionId },
    });
  }
}
