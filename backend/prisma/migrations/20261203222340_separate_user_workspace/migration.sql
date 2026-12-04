/*
  Warnings:

  - You are about to drop the column `email` on the `PlatformUser` table. All the data in the column will be lost.
  - You are about to drop the column `is_active` on the `PlatformUser` table. All the data in the column will be lost.
  - You are about to drop the column `is_verified` on the `PlatformUser` table. All the data in the column will be lost.
  - You are about to drop the column `password_hash` on the `PlatformUser` table. All the data in the column will be lost.
  - The `status` column on the `Subscription` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Added the required column `business_type` to the `PlatformUser` table without a default value. This is not possible if the table is not empty.
  - Added the required column `user_id` to the `PlatformUser` table without a default value. This is not possible if the table is not empty.
  - Added the required column `billing_cycle` to the `Subscription` table without a default value. This is not possible if the table is not empty.
  - Added the required column `features` to the `Subscription` table without a default value. This is not possible if the table is not empty.
  - Added the required column `price_paid` to the `Subscription` table without a default value. This is not possible if the table is not empty.
  - Added the required column `full_name` to the `TenantUser` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "VerticalType" AS ENUM ('SCHOOL', 'GYM', 'ECOMMERCE');

-- CreateEnum
CREATE TYPE "SubscriptionStatus" AS ENUM ('TRIALING', 'ACTIVE', 'PAST_DUE', 'CANCELED', 'EXPIRED');

-- DropForeignKey
ALTER TABLE "Subscription" DROP CONSTRAINT "Subscription_platform_user_id_fkey";

-- DropIndex
DROP INDEX "PlatformUser_email_key";

-- AlterTable
ALTER TABLE "PlatformUser" DROP COLUMN "email",
DROP COLUMN "is_active",
DROP COLUMN "is_verified",
DROP COLUMN "password_hash",
ADD COLUMN     "business_type" "VerticalType" NOT NULL,
ADD COLUMN     "user_id" UUID NOT NULL;

-- AlterTable
ALTER TABLE "Subscription" ADD COLUMN     "billing_cycle" TEXT NOT NULL,
ADD COLUMN     "features" JSONB NOT NULL,
ADD COLUMN     "price_paid" DECIMAL(10,2) NOT NULL,
DROP COLUMN "status",
ADD COLUMN     "status" "SubscriptionStatus" NOT NULL DEFAULT 'TRIALING';

-- AlterTable
ALTER TABLE "TenantUser" ADD COLUMN     "full_name" TEXT NOT NULL;

-- CreateTable
CREATE TABLE "User" (
    "id" UUID NOT NULL,
    "email" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL,
    "is_verified" BOOLEAN NOT NULL DEFAULT false,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TenantDomain" (
    "id" UUID NOT NULL,
    "platform_user_id" UUID NOT NULL,
    "domain" TEXT NOT NULL,
    "is_verified" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TenantDomain_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SchoolTenantData" (
    "id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "affiliations" TEXT,
    "principal_name" TEXT,

    CONSTRAINT "SchoolTenantData_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GymTenantData" (
    "id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "equipment_list" TEXT,

    CONSTRAINT "GymTenantData_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EcommerceTenantData" (
    "id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "currency" TEXT NOT NULL DEFAULT 'USD',

    CONSTRAINT "EcommerceTenantData_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SchoolProfile" (
    "id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "board" TEXT,
    "address" TEXT,
    "principal_name" TEXT,

    CONSTRAINT "SchoolProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AdmitCard" (
    "id" UUID NOT NULL,
    "school_profile_id" UUID NOT NULL,
    "tenant_user_id" UUID NOT NULL,
    "exam_name" TEXT NOT NULL,
    "roll_number" TEXT NOT NULL,
    "exam_schedule" JSONB NOT NULL,
    "is_released" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AdmitCard_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SchoolErpRecord" (
    "id" UUID NOT NULL,
    "school_profile_id" UUID NOT NULL,
    "record_type" TEXT NOT NULL,
    "data" JSONB NOT NULL,

    CONSTRAINT "SchoolErpRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GymProfile" (
    "id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "trainer_count" INTEGER NOT NULL DEFAULT 1,
    "equipment_list" JSONB,

    CONSTRAINT "GymProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GymAttendance" (
    "id" UUID NOT NULL,
    "gym_profile_id" UUID NOT NULL,
    "tenant_user_id" UUID NOT NULL,
    "check_in_time" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "GymAttendance_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StoreProfile" (
    "id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "currency" TEXT NOT NULL DEFAULT 'USD',
    "payment_gateway" JSONB,

    CONSTRAINT "StoreProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Product" (
    "id" UUID NOT NULL,
    "store_profile_id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "price" DECIMAL(10,2) NOT NULL,
    "stock" INTEGER NOT NULL DEFAULT 0,
    "is_active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "Product_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Order" (
    "id" UUID NOT NULL,
    "store_profile_id" UUID NOT NULL,
    "tenant_user_id" UUID NOT NULL,
    "total_amount" DECIMAL(10,2) NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Order_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TenantOtp" (
    "id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "email" TEXT NOT NULL,
    "otp" TEXT NOT NULL,
    "expires_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TenantOtp_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TenantSession" (
    "id" UUID NOT NULL,
    "tenant_user_id" UUID NOT NULL,
    "refresh_token" TEXT NOT NULL,
    "expires_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TenantSession_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PlatformSession" (
    "id" UUID NOT NULL,
    "user_id" UUID NOT NULL,
    "refresh_token" TEXT NOT NULL,
    "expires_at" TIMESTAMP(3) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PlatformSession_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TenantRole" (
    "id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "permissions" JSONB NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TenantRole_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TenantPermission" (
    "id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TenantPermission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TenantUserProfile" (
    "id" UUID NOT NULL,
    "tenant_user_id" UUID NOT NULL,
    "avatar_url" TEXT,
    "phone" TEXT,
    "address" TEXT,
    "metadata" JSONB,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TenantUserProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TenantFormConfig" (
    "id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "login_fields" JSONB NOT NULL,
    "register_fields" JSONB NOT NULL,
    "is_customized" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TenantFormConfig_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TenantWebsite" (
    "id" UUID NOT NULL,
    "tenant_id" UUID NOT NULL,
    "domain" TEXT,
    "theme_config" JSONB NOT NULL,
    "pages_content" JSONB NOT NULL,
    "is_published" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TenantWebsite_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "TenantDomain_platform_user_id_key" ON "TenantDomain"("platform_user_id");

-- CreateIndex
CREATE UNIQUE INDEX "TenantDomain_domain_key" ON "TenantDomain"("domain");

-- CreateIndex
CREATE UNIQUE INDEX "SchoolTenantData_tenant_id_key" ON "SchoolTenantData"("tenant_id");

-- CreateIndex
CREATE UNIQUE INDEX "GymTenantData_tenant_id_key" ON "GymTenantData"("tenant_id");

-- CreateIndex
CREATE UNIQUE INDEX "EcommerceTenantData_tenant_id_key" ON "EcommerceTenantData"("tenant_id");

-- CreateIndex
CREATE UNIQUE INDEX "SchoolProfile_tenant_id_key" ON "SchoolProfile"("tenant_id");

-- CreateIndex
CREATE UNIQUE INDEX "GymProfile_tenant_id_key" ON "GymProfile"("tenant_id");

-- CreateIndex
CREATE UNIQUE INDEX "StoreProfile_tenant_id_key" ON "StoreProfile"("tenant_id");

-- CreateIndex
CREATE INDEX "TenantOtp_tenant_id_email_idx" ON "TenantOtp"("tenant_id", "email");

-- CreateIndex
CREATE UNIQUE INDEX "TenantSession_refresh_token_key" ON "TenantSession"("refresh_token");

-- CreateIndex
CREATE INDEX "TenantSession_tenant_user_id_idx" ON "TenantSession"("tenant_user_id");

-- CreateIndex
CREATE UNIQUE INDEX "PlatformSession_refresh_token_key" ON "PlatformSession"("refresh_token");

-- CreateIndex
CREATE INDEX "PlatformSession_user_id_idx" ON "PlatformSession"("user_id");

-- CreateIndex
CREATE INDEX "TenantRole_tenant_id_idx" ON "TenantRole"("tenant_id");

-- CreateIndex
CREATE UNIQUE INDEX "TenantRole_tenant_id_name_key" ON "TenantRole"("tenant_id", "name");

-- CreateIndex
CREATE INDEX "TenantPermission_tenant_id_idx" ON "TenantPermission"("tenant_id");

-- CreateIndex
CREATE UNIQUE INDEX "TenantPermission_tenant_id_name_key" ON "TenantPermission"("tenant_id", "name");

-- CreateIndex
CREATE UNIQUE INDEX "TenantUserProfile_tenant_user_id_key" ON "TenantUserProfile"("tenant_user_id");

-- CreateIndex
CREATE INDEX "TenantUserProfile_tenant_user_id_idx" ON "TenantUserProfile"("tenant_user_id");

-- CreateIndex
CREATE UNIQUE INDEX "TenantFormConfig_tenant_id_key" ON "TenantFormConfig"("tenant_id");

-- CreateIndex
CREATE UNIQUE INDEX "TenantWebsite_tenant_id_key" ON "TenantWebsite"("tenant_id");

-- CreateIndex
CREATE UNIQUE INDEX "TenantWebsite_domain_key" ON "TenantWebsite"("domain");

-- CreateIndex
CREATE INDEX "PlatformUser_user_id_idx" ON "PlatformUser"("user_id");

-- CreateIndex
CREATE INDEX "PlatformUser_slug_idx" ON "PlatformUser"("slug");

-- CreateIndex
CREATE INDEX "TenantUser_tenant_id_idx" ON "TenantUser"("tenant_id");

-- AddForeignKey
ALTER TABLE "PlatformUser" ADD CONSTRAINT "PlatformUser_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Subscription" ADD CONSTRAINT "Subscription_platform_user_id_fkey" FOREIGN KEY ("platform_user_id") REFERENCES "PlatformUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TenantDomain" ADD CONSTRAINT "TenantDomain_platform_user_id_fkey" FOREIGN KEY ("platform_user_id") REFERENCES "PlatformUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SchoolTenantData" ADD CONSTRAINT "SchoolTenantData_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "PlatformUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GymTenantData" ADD CONSTRAINT "GymTenantData_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "PlatformUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EcommerceTenantData" ADD CONSTRAINT "EcommerceTenantData_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "PlatformUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SchoolProfile" ADD CONSTRAINT "SchoolProfile_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "PlatformUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AdmitCard" ADD CONSTRAINT "AdmitCard_school_profile_id_fkey" FOREIGN KEY ("school_profile_id") REFERENCES "SchoolProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AdmitCard" ADD CONSTRAINT "AdmitCard_tenant_user_id_fkey" FOREIGN KEY ("tenant_user_id") REFERENCES "TenantUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SchoolErpRecord" ADD CONSTRAINT "SchoolErpRecord_school_profile_id_fkey" FOREIGN KEY ("school_profile_id") REFERENCES "SchoolProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GymProfile" ADD CONSTRAINT "GymProfile_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "PlatformUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GymAttendance" ADD CONSTRAINT "GymAttendance_gym_profile_id_fkey" FOREIGN KEY ("gym_profile_id") REFERENCES "GymProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GymAttendance" ADD CONSTRAINT "GymAttendance_tenant_user_id_fkey" FOREIGN KEY ("tenant_user_id") REFERENCES "TenantUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StoreProfile" ADD CONSTRAINT "StoreProfile_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "PlatformUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Product" ADD CONSTRAINT "Product_store_profile_id_fkey" FOREIGN KEY ("store_profile_id") REFERENCES "StoreProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_store_profile_id_fkey" FOREIGN KEY ("store_profile_id") REFERENCES "StoreProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_tenant_user_id_fkey" FOREIGN KEY ("tenant_user_id") REFERENCES "TenantUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TenantSession" ADD CONSTRAINT "TenantSession_tenant_user_id_fkey" FOREIGN KEY ("tenant_user_id") REFERENCES "TenantUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PlatformSession" ADD CONSTRAINT "PlatformSession_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TenantRole" ADD CONSTRAINT "TenantRole_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "PlatformUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TenantPermission" ADD CONSTRAINT "TenantPermission_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "PlatformUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TenantUserProfile" ADD CONSTRAINT "TenantUserProfile_tenant_user_id_fkey" FOREIGN KEY ("tenant_user_id") REFERENCES "TenantUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TenantFormConfig" ADD CONSTRAINT "TenantFormConfig_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "PlatformUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TenantWebsite" ADD CONSTRAINT "TenantWebsite_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "PlatformUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;
