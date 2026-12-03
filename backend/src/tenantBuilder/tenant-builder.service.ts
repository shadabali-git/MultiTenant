import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TenantBuilderService {
  constructor(private prisma: PrismaService) {}

  // --- FORM CONFIG ---
  async getFormConfig(tenantId: string) {
    const config = await this.prisma.tenantFormConfig.findUnique({
      where: { tenant_id: tenantId },
    });
    if (!config) {
      throw new NotFoundException('Form configuration not found');
    }
    return config;
  }

  async upsertFormConfig(
    tenantId: string,
    dto: { login_fields: any; register_fields: any; is_customized?: boolean },
  ) {
    return this.prisma.tenantFormConfig.upsert({
      where: { tenant_id: tenantId },
      update: {
        login_fields: dto.login_fields,
        register_fields: dto.register_fields,
        is_customized: dto.is_customized ?? true,
      },
      create: {
        tenant_id: tenantId,
        login_fields: dto.login_fields,
        register_fields: dto.register_fields,
        is_customized: dto.is_customized ?? true,
      },
    });
  }

  // --- WEBSITE CONFIG ---
  async getWebsite(tenantId: string) {
    const website = await this.prisma.tenantWebsite.findUnique({
      where: { tenant_id: tenantId },
    });
    if (!website) {
      throw new NotFoundException('Website configuration not found');
    }
    return website;
  }

  async upsertWebsite(
    tenantId: string,
    dto: { domain?: string; theme_config: any; pages_content: any; is_published?: boolean },
  ) {
    return this.prisma.tenantWebsite.upsert({
      where: { tenant_id: tenantId },
      update: {
        domain: dto.domain,
        theme_config: dto.theme_config,
        pages_content: dto.pages_content,
        is_published: dto.is_published ?? false,
      },
      create: {
        tenant_id: tenantId,
        domain: dto.domain,
        theme_config: dto.theme_config,
        pages_content: dto.pages_content,
        is_published: dto.is_published ?? false,
      },
    });
  }
}
