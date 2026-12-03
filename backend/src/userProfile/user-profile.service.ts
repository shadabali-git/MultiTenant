import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UserProfileService {
  constructor(private prisma: PrismaService) {}

  async getProfile(tenantUserId: string) {
    const profile = await this.prisma.tenantUserProfile.findUnique({
      where: { tenant_user_id: tenantUserId },
    });
    if (!profile) {
      throw new NotFoundException('User profile not found');
    }
    return profile;
  }

  async upsertProfile(
    tenantUserId: string,
    dto: { avatar_url?: string; phone?: string; address?: string; metadata?: any },
  ) {
    return this.prisma.tenantUserProfile.upsert({
      where: { tenant_user_id: tenantUserId },
      update: {
        avatar_url: dto.avatar_url,
        phone: dto.phone,
        address: dto.address,
        metadata: dto.metadata,
      },
      create: {
        tenant_user_id: tenantUserId,
        avatar_url: dto.avatar_url,
        phone: dto.phone,
        address: dto.address,
        metadata: dto.metadata,
      },
    });
  }
}
