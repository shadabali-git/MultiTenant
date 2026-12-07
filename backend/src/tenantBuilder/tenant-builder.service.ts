import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as crypto from 'crypto';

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
    let website = await this.prisma.tenantWebsite.findUnique({
      where: { tenant_id: tenantId },
    });
    if (!website) {
      website = await this.prisma.tenantWebsite.create({
        data: {
          tenant_id: tenantId,
          theme_config: { primaryColor: '#3b82f6', font: 'Inter' },
          pages_content: [],
          is_published: false,
        },
      });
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

  async updateTheme(tenantId: string, theme_config: any) {
    await this.getWebsite(tenantId);
    return this.prisma.tenantWebsite.update({
      where: { tenant_id: tenantId },
      data: { theme_config },
    });
  }

  async createPage(tenantId: string, pageDto: { title: string; slug: string; content?: any; [key: string]: any }) {
    const website = await this.getWebsite(tenantId);
    const pages = Array.isArray(website.pages_content) ? [...website.pages_content] : [];
    
    const newPage = {
      ...pageDto,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
    };

    pages.push(newPage);

    return this.prisma.tenantWebsite.update({
      where: { tenant_id: tenantId },
      data: { pages_content: pages },
    });
  }

  async updatePage(tenantId: string, pageId: string, pageDto: any) {
    const website = await this.getWebsite(tenantId);
    const pages = Array.isArray(website.pages_content) ? [...website.pages_content] : [];

    const index = pages.findIndex((p: any) => p && (p.id === pageId || p.slug === pageId));
    if (index === -1) {
      throw new NotFoundException(`Page '${pageId}' not found`);
    }

    const existingPage = (typeof pages[index] === 'object' && pages[index] !== null) ? pages[index] : {};

    pages[index] = {
      ...existingPage,
      ...pageDto,
      updated_at: new Date().toISOString(),
    };

    return this.prisma.tenantWebsite.update({
      where: { tenant_id: tenantId },
      data: { pages_content: pages },
    });
  }

  async uploadMedia(tenantId: string, file: { originalname: string; mimetype: string; size: number; buffer?: Buffer } | any) {
    const fileUrl = file?.path || file?.url || `/uploads/${file?.originalname || 'file'}`;
    const media = await this.prisma.tenantMedia.create({
      data: {
        platform_user_id: tenantId,
        file_name: file?.originalname || 'uploaded-file',
        file_url: fileUrl,
        file_type: file?.mimetype || 'application/octet-stream',
        file_size: file?.size || 0,
      },
    });
    return media;
  }

  async publishWebsite(tenantId: string) {
    await this.getWebsite(tenantId);
    return this.prisma.tenantWebsite.update({
      where: { tenant_id: tenantId },
      data: { is_published: true },
    });
  }
}
