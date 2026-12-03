import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { TenantAdminModule } from './tenantAdmin/tenant-admin.module';
import { RbacModule } from './rbac/rbac.module';
import { UserProfileModule } from './userProfile/user-profile.module';
import { TenantBuilderModule } from './tenantBuilder/tenant-builder.module';
import { PrismaService } from './prisma/prisma.service';
import { PrismaModule } from './prisma/prisma.module';
import { RedisModule } from './redis/redis.module';
import { EmailService } from './email/email.service';
import { EmailModule } from './email/email.module';

@Module({
  imports: [AuthModule, TenantAdminModule, RbacModule, UserProfileModule, TenantBuilderModule, PrismaModule, RedisModule, EmailModule],
  controllers: [AppController],
  providers: [AppService, PrismaService, EmailService],
})
export class AppModule {}
