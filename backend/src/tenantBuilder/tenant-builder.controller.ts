import { Controller, Get, Put, Post, Param, Body, UseInterceptors, UploadedFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { TenantBuilderService } from './tenant-builder.service';

@Controller(['tenant-builder/:tenantId', 'platform/workspaces/:id'])
export class TenantBuilderController {
  constructor(private readonly tenantBuilderService: TenantBuilderService) {}

  private getId(params: { tenantId?: string; id?: string }): string {
    return params.tenantId || params.id || '';
  }

  @Get('form-config')
  async getFormConfig(@Param() params: { tenantId?: string; id?: string }) {
    return this.tenantBuilderService.getFormConfig(this.getId(params));
  }

  @Put('form-config')
  async upsertFormConfig(
    @Param() params: { tenantId?: string; id?: string },
    @Body() body: { login_fields: any; register_fields: any; is_customized?: boolean },
  ) {
    return this.tenantBuilderService.upsertFormConfig(this.getId(params), body);
  }

  @Put('forms')
  async updateForms(
    @Param() params: { tenantId?: string; id?: string },
    @Body() body: { login_fields: any; register_fields: any; is_customized?: boolean },
  ) {
    return this.tenantBuilderService.upsertFormConfig(this.getId(params), body);
  }

  @Get('website')
  async getWebsite(@Param() params: { tenantId?: string; id?: string }) {
    return this.tenantBuilderService.getWebsite(this.getId(params));
  }

  @Put('website')
  async upsertWebsite(
    @Param() params: { tenantId?: string; id?: string },
    @Body() body: { domain?: string; theme_config: any; pages_content: any; is_published?: boolean },
  ) {
    return this.tenantBuilderService.upsertWebsite(this.getId(params), body);
  }

  @Put('website/theme')
  async updateTheme(
    @Param() params: { tenantId?: string; id?: string },
    @Body() body: { theme_config: any },
  ) {
    return this.tenantBuilderService.updateTheme(this.getId(params), body.theme_config);
  }

  @Post('website/pages')
  async createPage(
    @Param() params: { tenantId?: string; id?: string },
    @Body() body: { title: string; slug: string; content?: any; [key: string]: any },
  ) {
    return this.tenantBuilderService.createPage(this.getId(params), body);
  }

  @Put('website/pages/:pageId')
  async updatePage(
    @Param() params: { tenantId?: string; id?: string },
    @Param('pageId') pageId: string,
    @Body() body: any,
  ) {
    return this.tenantBuilderService.updatePage(this.getId(params), pageId, body);
  }

  @Post('media')
  @UseInterceptors(FileInterceptor('file'))
  async uploadMedia(
    @Param() params: { tenantId?: string; id?: string },
    @UploadedFile() file: any,
    @Body() body: any,
  ) {
    const fileData = file || body;
    return this.tenantBuilderService.uploadMedia(this.getId(params), fileData);
  }

  @Post('website/publish')
  async publishWebsite(@Param() params: { tenantId?: string; id?: string }) {
    return this.tenantBuilderService.publishWebsite(this.getId(params));
  }
}
