import { Body, Controller, Get, Req, Post } from '@nestjs/common';
import { TenantsService } from './tenants.service';
import type { Request } from 'express';

@Controller('tenants')
export class TenantsController {
    constructor(private readonly tenantsService: TenantsService) { }

    @Post()
    async createTenant(@Body() body: any) {
        return this.tenantsService.createTenant(
            {
                slug: body.slug,
                name: body.name,
                ownerEmail: body.ownerEmail,
                ownerName: body.ownerName,
            }
        );
    }
    @Get('me')
    getTenant(@Req() req: Request) {
        const host = req.headers.host || '';
        return this.tenantsService.getTenantByHost(host);
    }


}
