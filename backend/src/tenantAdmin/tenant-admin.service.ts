import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TenantAdminService {
  constructor(private prisma: PrismaService) {}

  async getTenantDashboard(platformUserId: string) {
    const user = await this.prisma.platformUser.findUnique({
      where: { id: platformUserId },
      include: {
        Subscription: true,
        schoolProfile: true,
        gymProfile: true,
        storeProfile: true,
        schoolData: true,
        gymData: true,
        ecommerceData: true,
      },
    });

    if (!user) {
      throw new NotFoundException('Platform tenant user not found');
    }

    return {
      user: {
        id: user.id,
        email: user.email,
        business_name: user.business_name,
        slug: user.slug,
        vertical: user.business_type,
      },
      subscription: user.Subscription,
      profile:
        user.business_type === 'SCHOOL'
          ? user.schoolProfile || user.schoolData
          : user.business_type === 'GYM'
          ? user.gymProfile || user.gymData
          : user.storeProfile || user.ecommerceData,
    };
  }

  async updateFeatures(platformUserId: string, features: any) {
    const subscription = await this.prisma.subscription.findUnique({
      where: { platform_user_id: platformUserId },
    });

    if (!subscription) {
      throw new NotFoundException('Subscription not found for this tenant');
    }

    const updated = await this.prisma.subscription.update({
      where: { platform_user_id: platformUserId },
      data: { features },
    });

    return { message: 'Tenant features updated successfully', subscription: updated };
  }

  async updateSubscription(
    platformUserId: string,
    dto: { plan_name: string; price_paid: number; billing_cycle: string },
  ) {
    const subscription = await this.prisma.subscription.findUnique({
      where: { platform_user_id: platformUserId },
    });

    if (!subscription) {
      throw new NotFoundException('Subscription not found for this tenant');
    }

    const updated = await this.prisma.subscription.update({
      where: { platform_user_id: platformUserId },
      data: {
        plan_name: dto.plan_name,
        price_paid: dto.price_paid,
        billing_cycle: dto.billing_cycle,
      },
    });

    return { message: 'Tenant subscription updated successfully', subscription: updated };
  }
}
