/*
  Warnings:

  - You are about to drop the `_AssetToProject` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_AssetToProject" DROP CONSTRAINT "_AssetToProject_A_fkey";

-- DropForeignKey
ALTER TABLE "_AssetToProject" DROP CONSTRAINT "_AssetToProject_B_fkey";

-- DropTable
DROP TABLE "_AssetToProject";

-- CreateTable
CREATE TABLE "_ProjectToAsset" (
    "A" TEXT NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "_ProjectToAsset_AB_unique" ON "_ProjectToAsset"("A", "B");

-- CreateIndex
CREATE INDEX "_ProjectToAsset_B_index" ON "_ProjectToAsset"("B");

-- AddForeignKey
ALTER TABLE "_ProjectToAsset" ADD CONSTRAINT "_ProjectToAsset_A_fkey" FOREIGN KEY ("A") REFERENCES "Asset"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ProjectToAsset" ADD CONSTRAINT "_ProjectToAsset_B_fkey" FOREIGN KEY ("B") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;
