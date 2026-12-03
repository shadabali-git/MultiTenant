import { Module } from '@nestjs/common';
import { TenantBuilderController } from './tenant-builder.controller';
import { TenantBuilderService } from './tenant-builder.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [TenantBuilderController],
  providers: [TenantBuilderService],
  exports: [TenantBuilderService],
})
export class TenantBuilderModule {}
