import { Test, TestingModule } from '@nestjs/testing';
import { TenantConfigurationService } from './tenant-configuration.service';
import { PrismaService } from '../prisma/prisma.service';
import { ConflictException, NotFoundException } from '@nestjs/common';

jest.mock('generated/prisma/client', () => ({
  PrismaClient: class {},
}));

describe('TenantConfigurationService', () => {
  let service: TenantConfigurationService;
  let prismaService: PrismaService;

  const mockPrismaService = {
    platformUser: {
      findUnique: jest.fn().mockResolvedValue({ id: 'ws-uuid-1', slug: 'fish-cry', user_id: 'user-1' }),
      findFirst: jest.fn().mockResolvedValue({ id: 'ws-uuid-1', slug: 'fish-cry', user_id: 'user-1' }),
    },
    tenantWebsite: {
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
    tenantFormConfig: {
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
    $transaction: jest.fn((callback) => callback(mockPrismaService)),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TenantConfigurationService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<TenantConfigurationService>(TenantConfigurationService);
    prismaService = module.get<PrismaService>(PrismaService);
    jest.clearAllMocks();
    mockPrismaService.platformUser.findUnique.mockResolvedValue({ id: 'ws-uuid-1', slug: 'fish-cry', user_id: 'user-1' });
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('createConfiguration', () => {
    it('should successfully create both tenant website and form config when none exist', async () => {
      mockPrismaService.tenantWebsite.findUnique.mockResolvedValueOnce(null);
      mockPrismaService.tenantFormConfig.findUnique.mockResolvedValueOnce(null);

      const mockWebsite = { id: 'web-1', tenant_id: 'ws-uuid-1', domain: null, theme_config: {}, pages_content: [], is_published: false };
      const mockForm = { id: 'form-1', tenant_id: 'ws-uuid-1', login_fields: [], register_fields: [], is_customized: false };

      mockPrismaService.tenantWebsite.create.mockResolvedValueOnce(mockWebsite);
      mockPrismaService.tenantFormConfig.create.mockResolvedValueOnce(mockForm);

      const result = await service.createConfiguration('ws-uuid-1', {});

      expect(result).toEqual({ website: mockWebsite, formConfig: mockForm });
      expect(mockPrismaService.platformUser.findUnique).toHaveBeenCalledWith({
        where: { id: 'ws-uuid-1' },
      });
      expect(mockPrismaService.tenantWebsite.create).toHaveBeenCalled();
      expect(mockPrismaService.tenantFormConfig.create).toHaveBeenCalled();
    });

    it('should throw ConflictException if configuration already exists', async () => {
      mockPrismaService.tenantWebsite.findUnique.mockResolvedValueOnce({ id: 'web-1' });
      mockPrismaService.tenantFormConfig.findUnique.mockResolvedValueOnce(null);

      await expect(service.createConfiguration('ws-uuid-1', {})).rejects.toThrow(ConflictException);
    });
  });

  describe('getConfiguration', () => {
    it('should return website and form config when found', async () => {
      const mockWebsite = { id: 'web-1', tenant_id: 'ws-uuid-1' };
      const mockForm = { id: 'form-1', tenant_id: 'ws-uuid-1' };

      mockPrismaService.tenantWebsite.findUnique.mockResolvedValueOnce(mockWebsite);
      mockPrismaService.tenantFormConfig.findUnique.mockResolvedValueOnce(mockForm);

      const result = await service.getConfiguration('ws-uuid-1');
      expect(result).toEqual({ website: mockWebsite, formConfig: mockForm });
    });

    it('should throw NotFoundException when workspace not found', async () => {
      mockPrismaService.platformUser.findUnique.mockResolvedValueOnce(null);

      await expect(service.getConfiguration('unknown-uuid')).rejects.toThrow(NotFoundException);
    });
  });

  describe('updateWebsite', () => {
    it('should successfully update website configuration', async () => {
      mockPrismaService.tenantWebsite.findUnique.mockResolvedValueOnce({ id: 'web-1', tenant_id: 'ws-uuid-1' });
      const updatedWebsite = { id: 'web-1', tenant_id: 'ws-uuid-1', domain: 'example.com' };
      mockPrismaService.tenantWebsite.update.mockResolvedValueOnce(updatedWebsite);

      const result = await service.updateWebsite('ws-uuid-1', { domain: 'example.com' });
      expect(result).toEqual(updatedWebsite);
    });

    it('should throw NotFoundException if website config does not exist', async () => {
      mockPrismaService.tenantWebsite.findUnique.mockResolvedValueOnce(null);

      await expect(service.updateWebsite('ws-uuid-1', { domain: 'example.com' })).rejects.toThrow(NotFoundException);
    });
  });

  describe('updateFormConfig', () => {
    it('should successfully update form configuration', async () => {
      mockPrismaService.tenantFormConfig.findUnique.mockResolvedValueOnce({ id: 'form-1', tenant_id: 'ws-uuid-1' });
      const updatedForm = { id: 'form-1', tenant_id: 'ws-uuid-1', is_customized: true };
      mockPrismaService.tenantFormConfig.update.mockResolvedValueOnce(updatedForm);

      const result = await service.updateFormConfig('ws-uuid-1', { is_customized: true });
      expect(result).toEqual(updatedForm);
    });

    it('should throw NotFoundException if form config does not exist', async () => {
      mockPrismaService.tenantFormConfig.findUnique.mockResolvedValueOnce(null);

      await expect(service.updateFormConfig('ws-uuid-1', { is_customized: true })).rejects.toThrow(NotFoundException);
    });
  });
});
