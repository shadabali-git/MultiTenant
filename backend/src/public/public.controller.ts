import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { PublicService } from './public.service';

@Controller('public/tenants/:slug')
export class PublicController {
  constructor(private readonly publicService: PublicService) {}

  @Get('website')
  async getWebsite(@Param('slug') slug: string) {
    return this.publicService.getWebsite(slug);
  }

  @Get('pages/:pageSlug')
  async getPage(@Param('slug') slug: string, @Param('pageSlug') pageSlug: string) {
    return this.publicService.getPage(slug, pageSlug);
  }

  @Get('forms')
  async getForms(@Param('slug') slug: string) {
    return this.publicService.getForms(slug);
  }

  @Post('auth/register')
  async register(
    @Param('slug') slug: string,
    @Body() dto: { email: string; password: string; full_name: string; role?: string; [key: string]: any },
  ) {
    return this.publicService.registerTenantUser(slug, dto);
  }

  @Post('auth/login')
  async login(
    @Param('slug') slug: string,
    @Body() dto: { email: string; password: string },
  ) {
    return this.publicService.loginTenantUser(slug, dto);
  }
}
