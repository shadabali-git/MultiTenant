import { Injectable, NotFoundException, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class PublicService {
  constructor(private prisma: PrismaService) {}

  private async getTenantBySlug(slug: string) {
    const tenant = await this.prisma.platformUser.findUnique({
      where: { slug },
    });
    if (!tenant) {
      throw new NotFoundException(`Tenant with slug '${slug}' not found`);
    }
    return tenant;
  }

  async getWebsite(slug: string) {
    const tenant = await this.getTenantBySlug(slug);
    const website = await this.prisma.tenantWebsite.findUnique({
      where: { tenant_id: tenant.id },
    });

    if (!website || !website.is_published) {
      throw new NotFoundException('Website configuration not found or not published');
    }

    // Return only safe public fields, omitting database IDs, tenant IDs, internal timestamps
    return {
      domain: website.domain,
      theme_config: website.theme_config,
      pages_content: website.pages_content,
      is_published: website.is_published,
    };
  }

  async getPage(slug: string, pageSlug: string) {
    const website = await this.getWebsite(slug); // ensures is_published check and safe projection
    const pages = Array.isArray(website.pages_content) ? website.pages_content : [];
    const page = pages.find((p: any) => p && (p.slug === pageSlug || p.id === pageSlug));

    if (!page) {
      throw new NotFoundException(`Page '${pageSlug}' not found`);
    }

    return page;
  }

  async getForms(slug: string) {
    const tenant = await this.getTenantBySlug(slug);
    const formConfig = await this.prisma.tenantFormConfig.findUnique({
      where: { tenant_id: tenant.id },
    });

    const defaultLoginFields = [
      { name: 'email', type: 'email', required: true, label: 'Email Address' },
      { name: 'password', type: 'password', required: true, label: 'Password' },
    ];

    const defaultRegisterFields = [
      { name: 'full_name', type: 'text', required: true, label: 'Full Name' },
      { name: 'email', type: 'email', required: true, label: 'Email Address' },
      { name: 'password', type: 'password', required: true, label: 'Password' },
    ];

    if (!formConfig) {
      return {
        login_fields: defaultLoginFields,
        register_fields: defaultRegisterFields,
        is_customized: false,
      };
    }

    // Expose only the fields needed to render login and registration forms
    return {
      login_fields: formConfig.login_fields,
      register_fields: formConfig.register_fields,
      is_customized: formConfig.is_customized,
    };
  }

  async registerTenantUser(slug: string, dto: { email: string; password: string; full_name: string; role?: string; [key: string]: any }) {
    const tenant = await this.getTenantBySlug(slug);

    const existingUser = await this.prisma.tenantUser.findUnique({
      where: {
        tenant_id_email: {
          tenant_id: tenant.id,
          email: dto.email,
        },
      },
    });

    if (existingUser) {
      throw new BadRequestException('User with this email already exists for this tenant');
    }

    const password_hash = await bcrypt.hash(dto.password, 10);

    const user = await this.prisma.tenantUser.create({
      data: {
        tenant_id: tenant.id,
        email: dto.email,
        password_hash,
        full_name: dto.full_name,
        role: dto.role || 'user',
      },
    });

    const { password_hash: _, ...result } = user;
    return { message: 'Registration successful', user: result };
  }

  async loginTenantUser(slug: string, dto: { email: string; password: string }) {
    const tenant = await this.getTenantBySlug(slug);

    const user = await this.prisma.tenantUser.findUnique({
      where: {
        tenant_id_email: {
          tenant_id: tenant.id,
          email: dto.email,
        },
      },
    });

    if (!user || !user.is_active) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.password_hash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const { password_hash: _, ...result } = user;
    return { message: 'Login successful', user: result };
  }
}
