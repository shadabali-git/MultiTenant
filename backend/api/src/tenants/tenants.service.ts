import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { features } from 'process';

@Injectable()
export class TenantsService {
    constructor(private prisma: PrismaService) { }

    async createTenant(input:
        {
            slug: string,
            name: string,
            ownerEmail: string,
            ownerName?: string
            theme?: {
                primary?: string;
                secondary?: string;
            };
            features?: string[];
            limits?: {
                maxProducts?: number;
                maxUsers?: number;
            };
        }
    ) {
        if (!input.slug || !input.name || !input.ownerEmail) {
            throw new BadRequestException('Missing required fields: slug, name, or ownerEmail.');
        }
        const SlugAlreadyExists = await this.prisma.tenant.findUnique({ where: { slug: input.slug } });
        if (SlugAlreadyExists) {
            throw new ConflictException('Tenant with this slug already exists.');
        }
        return this.prisma.$transaction(async (tx) => {
            const tenant = await tx.tenant.create({
                data: {
                    slug: input.slug.toLowerCase().trim(),
                    name: input.name,
                },
            });
            const owner = await tx.user.create({
                data: {
                    email: input.ownerEmail,
                    name: input.ownerName,
                    tenantId: tenant.id,
                },
            });
            const tenantConfig = await tx.tenantConfig.create({
                data: {
                    tenantId: tenant.id,
                    theme: input.theme || { primary: '#0000ff'}, 
                    features: input.features || ['catalog', 'reviews'],
                    limits: input.limits || { "maxProducts": 50 }
                },
            });
            return { tenant, owner, tenantConfig };
        })
    }

    private extractSlugFromHost(host: string): string {
        // Example host values:
        // - momos-king.localhost:3000
        // - momos-king.localhost
        // - momos-king.myapp.com
        // - www.myapp.com
        // - localhost:3000

        const cleanHost = host.split(':')[0].toLowerCase().trim(); // remove port

        if (!cleanHost) {
            throw new BadRequestException('Host header is empty');
        }

        // Local dev: require subdomain.localhost
        if (cleanHost.endsWith('localhost')) {
            if (!cleanHost.includes('.localhost')) {
                throw new BadRequestException(
                    'No subdomain found. Use format: {tenant}.localhost',
                );
            }

            // momos-king.localhost -> momos-king
            const slug = cleanHost.split('.localhost')[0];
            if (!slug) {
                throw new BadRequestException('Invalid localhost subdomain format');
            }
            return slug;
        }

        // Real domain: require at least 3 parts => tenant.domain.tld
        const parts = cleanHost.split('.');
        if (parts.length < 3) {
            throw new BadRequestException(
                'No subdomain found. Use format: {tenant}.domain.tld',
            );
        }

        const slug = parts[0];
        if (!slug || slug === 'www') {
            throw new BadRequestException('Invalid subdomain');
        }

        return slug;
    }

    async getTenantByHost(host: string) {
        if (!host) {
            throw new BadRequestException('Host header is required');
        }

        const slug = this.extractSlugFromHost(host);

        const tenant = await this.prisma.tenant.findUnique({
            where: { slug },
        });

        if (!tenant) {
            throw new NotFoundException(`Tenant not found for slug: ${slug}`);
        }

        return tenant;
    }
}
