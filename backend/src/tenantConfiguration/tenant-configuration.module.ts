import { Module } from '@nestjs/common';
import { TenantConfigurationController } from './tenant-configuration.controller';
import { TenantConfigurationService } from './tenant-configuration.service';
import { PrismaModule } from '../prisma/prisma.module';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    PrismaModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'saas-super-secret-jwt-key-2026',
    }),
  ],
  controllers: [TenantConfigurationController],
  providers: [TenantConfigurationService],
})
export class TenantConfigurationModule {}
