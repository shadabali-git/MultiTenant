import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTenantConfigurationDto } from './dto/create-tenant-configuration.dto';
import { UpdateTenantWebsiteDto } from './dto/update-tenant-website.dto';
import { UpdateTenantFormConfigDto } from './dto/update-tenant-form-config.dto';
import * as crypto from 'crypto';

@Injectable()
export class TenantConfigurationService {
  constructor(private readonly prisma: PrismaService) {}

  private async resolveWorkspaceId(workspaceId: string): Promise<string> {
    const workspace = await this.prisma.platformUser.findUnique({
      where: { id: workspaceId },
    });

    if (!workspace) {
      throw new NotFoundException('Workspace not found');
    }

    return workspace.id;
  }

  async createConfiguration(workspaceId: string, dto: CreateTenantConfigurationDto) {
    const resolvedId = await this.resolveWorkspaceId(workspaceId);

    // Check if configuration already exists
    const existingWebsite = await this.prisma.tenantWebsite.findUnique({
      where: { tenant_id: resolvedId },
    });
    const existingFormConfig = await this.prisma.tenantFormConfig.findUnique({
      where: { tenant_id: resolvedId },
    });

    if (existingWebsite || existingFormConfig) {
      throw new ConflictException('Configuration already exists for this workspace');
    }

    const defaultTheme = {
      primaryColor: '#3b82f6',
      secondaryColor: '#10b981',
      backgroundColor: '#ffffff',
      textColor: '#1f2937',
      font: 'Inter',
    };

    const defaultPages = [
      {
        id: crypto.randomUUID(),
        title: 'Home',
        slug: 'home',
        content: { heroTitle: 'Welcome to our workspace', subtitle: 'Powered by SaaS platform' },
        created_at: new Date().toISOString(),
      },
      {
        id: crypto.randomUUID(),
        title: 'About',
        slug: 'about',
        content: { description: 'Learn more about our services and offerings.' },
        created_at: new Date().toISOString(),
      },
    ];

    const defaultLoginFields = [
      { name: 'email', type: 'email', required: true, label: 'Email Address' },
      { name: 'password', type: 'password', required: true, label: 'Password' },
    ];

    const defaultRegisterFields = [
      { name: 'full_name', type: 'text', required: true, label: 'Full Name' },
      { name: 'email', type: 'email', required: true, label: 'Email Address' },
      { name: 'password', type: 'password', required: true, label: 'Password' },
    ];

    const result = await this.prisma.$transaction(async (tx) => {
      const website = await tx.tenantWebsite.create({
        data: {
          tenant_id: resolvedId,
          domain: dto.domain,
          theme_config: dto.theme_config || defaultTheme,
          pages_content: dto.pages_content || defaultPages,
          is_published: dto.is_published ?? false,
        },
      });

      const formConfig = await tx.tenantFormConfig.create({
        data: {
          tenant_id: resolvedId,
          login_fields: dto.login_fields || defaultLoginFields,
          register_fields: dto.register_fields || defaultRegisterFields,
          is_customized: dto.is_customized ?? false,
        },
      });

      return { website, formConfig };
    });

    return result;
  }

  async getConfiguration(workspaceId: string) {
    const resolvedId = await this.resolveWorkspaceId(workspaceId);

    const website = await this.prisma.tenantWebsite.findUnique({
      where: { tenant_id: resolvedId },
    });

    const formConfig = await this.prisma.tenantFormConfig.findUnique({
      where: { tenant_id: resolvedId },
    });

    if (!website && !formConfig) {
      throw new NotFoundException('Configuration not found for this workspace');
    }

    return {
      website: website || null,
      formConfig: formConfig || null,
    };
  }

  async updateWebsite(workspaceId: string, dto: UpdateTenantWebsiteDto) {
    const resolvedId = await this.resolveWorkspaceId(workspaceId);

    const existing = await this.prisma.tenantWebsite.findUnique({
      where: { tenant_id: resolvedId },
    });

    if (!existing) {
      throw new NotFoundException('Website configuration not found');
    }

    const updateData: any = {};
    if (dto.domain !== undefined) updateData.domain = dto.domain;
    if (dto.theme_config !== undefined) updateData.theme_config = dto.theme_config;
    if (dto.pages_content !== undefined) updateData.pages_content = dto.pages_content;
    if (dto.is_published !== undefined) updateData.is_published = dto.is_published;

    return this.prisma.tenantWebsite.update({
      where: { tenant_id: resolvedId },
      data: updateData,
    });
  }

  async updateFormConfig(workspaceId: string, dto: UpdateTenantFormConfigDto) {
    const resolvedId = await this.resolveWorkspaceId(workspaceId);

    const existing = await this.prisma.tenantFormConfig.findUnique({
      where: { tenant_id: resolvedId },
    });

    if (!existing) {
      throw new NotFoundException('Form configuration not found');
    }

    const updateData: any = {};
    if (dto.login_fields !== undefined) updateData.login_fields = dto.login_fields;
    if (dto.register_fields !== undefined) updateData.register_fields = dto.register_fields;
    if (dto.is_customized !== undefined) updateData.is_customized = dto.is_customized;

    return this.prisma.tenantFormConfig.update({
      where: { tenant_id: resolvedId },
      data: updateData,
    });
  }
}
