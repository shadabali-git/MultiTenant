import { Test, TestingModule } from '@nestjs/testing';
import { PublicService } from './public.service';
import { PrismaService } from '../prisma/prisma.service';
import { NotFoundException } from '@nestjs/common';

jest.mock('generated/prisma/client', () => ({
  PrismaClient: class {},
}));

describe('PublicService', () => {
  let service: PublicService;
  let prismaService: PrismaService;

  const mockPrismaService = {
    platformUser: {
      findUnique: jest.fn(),
    },
    tenantWebsite: {
      findUnique: jest.fn(),
    },
    tenantFormConfig: {
      findUnique: jest.fn(),
    },
    tenantUser: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PublicService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<PublicService>(PublicService);
    prismaService = module.get<PrismaService>(PrismaService);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getWebsite', () => {
    it('should return safe public website fields when published is true', async () => {
      mockPrismaService.platformUser.findUnique.mockResolvedValueOnce({ id: 'tenant-1', slug: 'fish-cry' });
      mockPrismaService.tenantWebsite.findUnique.mockResolvedValueOnce({
        id: 'web-uuid-secret',
        tenant_id: 'tenant-1',
        domain: 'fish-cry.com',
        theme_config: { primary: '#000' },
        pages_content: [{ slug: 'home', title: 'Home' }],
        is_published: true,
        created_at: new Date(),
        updated_at: new Date(),
      });

      const result = await service.getWebsite('fish-cry');

      expect(result).toEqual({
        domain: 'fish-cry.com',
        theme_config: { primary: '#000' },
        pages_content: [{ slug: 'home', title: 'Home' }],
        is_published: true,
      });
      // Ensure private fields are not leaked
      expect((result as any).id).toBeUndefined();
      expect((result as any).tenant_id).toBeUndefined();
      expect((result as any).created_at).toBeUndefined();
    });

    it('should throw NotFoundException if website is not published (is_published: false)', async () => {
      mockPrismaService.platformUser.findUnique.mockResolvedValueOnce({ id: 'tenant-1', slug: 'fish-cry' });
      mockPrismaService.tenantWebsite.findUnique.mockResolvedValueOnce({
        id: 'web-uuid-secret',
        tenant_id: 'tenant-1',
        is_published: false,
      });

      await expect(service.getWebsite('fish-cry')).rejects.toThrow(NotFoundException);
    });

    it('should throw NotFoundException if website does not exist', async () => {
      mockPrismaService.platformUser.findUnique.mockResolvedValueOnce({ id: 'tenant-1', slug: 'fish-cry' });
      mockPrismaService.tenantWebsite.findUnique.mockResolvedValueOnce(null);

      await expect(service.getWebsite('fish-cry')).rejects.toThrow(NotFoundException);
    });
  });

  describe('getForms', () => {
    it('should return safe public form fields without internal metadata', async () => {
      mockPrismaService.platformUser.findUnique.mockResolvedValueOnce({ id: 'tenant-1', slug: 'fish-cry' });
      mockPrismaService.tenantFormConfig.findUnique.mockResolvedValueOnce({
        id: 'form-uuid-secret',
        tenant_id: 'tenant-1',
        login_fields: [{ name: 'email', type: 'email' }],
        register_fields: [{ name: 'full_name', type: 'text' }],
        is_customized: true,
        created_at: new Date(),
      });

      const result = await service.getForms('fish-cry');

      expect(result).toEqual({
        login_fields: [{ name: 'email', type: 'email' }],
        register_fields: [{ name: 'full_name', type: 'text' }],
        is_customized: true,
      });
      expect((result as any).id).toBeUndefined();
      expect((result as any).tenant_id).toBeUndefined();
    });
  });
});
