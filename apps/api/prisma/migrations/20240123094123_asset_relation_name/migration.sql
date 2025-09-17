/*
  Warnings:

  - You are about to drop the column `assetInfo3DId` on the `Asset` table. All the data in the column will be lost.
  - You are about to drop the column `assetInfoImageId` on the `Asset` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[asset_info_3d_id]` on the table `Asset` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[asset_info_image_id]` on the table `Asset` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "Asset" DROP CONSTRAINT "Asset_assetInfo3DId_fkey";

-- DropForeignKey
ALTER TABLE "Asset" DROP CONSTRAINT "Asset_assetInfoImageId_fkey";

-- DropIndex
DROP INDEX "Asset_assetInfo3DId_key";

-- DropIndex
DROP INDEX "Asset_assetInfoImageId_key";

-- AlterTable
ALTER TABLE "Asset" DROP COLUMN "assetInfo3DId",
DROP COLUMN "assetInfoImageId",
ADD COLUMN     "asset_info_3d_id" TEXT,
ADD COLUMN     "asset_info_image_id" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Asset_asset_info_3d_id_key" ON "Asset"("asset_info_3d_id");

-- CreateIndex
CREATE UNIQUE INDEX "Asset_asset_info_image_id_key" ON "Asset"("asset_info_image_id");

-- AddForeignKey
ALTER TABLE "Asset" ADD CONSTRAINT "Asset_asset_info_3d_id_fkey" FOREIGN KEY ("asset_info_3d_id") REFERENCES "AssetInfo_3D"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Asset" ADD CONSTRAINT "Asset_asset_info_image_id_fkey" FOREIGN KEY ("asset_info_image_id") REFERENCES "AssetInfo_Image"("id") ON DELETE SET NULL ON UPDATE CASCADE;
