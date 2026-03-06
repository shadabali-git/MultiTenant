-- DropIndex
DROP INDEX "TenantUser_tenant_id_key";

-- AlterTable
ALTER TABLE "PlatformUser" ALTER COLUMN "id" DROP DEFAULT;

-- AlterTable
ALTER TABLE "Subscription" ALTER COLUMN "id" DROP DEFAULT;

-- AlterTable
ALTER TABLE "TenantUser" ALTER COLUMN "id" DROP DEFAULT;
