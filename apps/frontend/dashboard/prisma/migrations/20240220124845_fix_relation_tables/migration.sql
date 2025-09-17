/*
  Warnings:

  - You are about to drop the `_user_to_asset` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_user_to_collection` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_user_to_project` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_user_to_asset" DROP CONSTRAINT "_user_to_asset_A_fkey";

-- DropForeignKey
ALTER TABLE "_user_to_asset" DROP CONSTRAINT "_user_to_asset_B_fkey";

-- DropForeignKey
ALTER TABLE "_user_to_collection" DROP CONSTRAINT "_user_to_collection_A_fkey";

-- DropForeignKey
ALTER TABLE "_user_to_collection" DROP CONSTRAINT "_user_to_collection_B_fkey";

-- DropForeignKey
ALTER TABLE "_user_to_project" DROP CONSTRAINT "_user_to_project_A_fkey";

-- DropForeignKey
ALTER TABLE "_user_to_project" DROP CONSTRAINT "_user_to_project_B_fkey";

-- DropTable
DROP TABLE "_user_to_asset";

-- DropTable
DROP TABLE "_user_to_collection";

-- DropTable
DROP TABLE "_user_to_project";

-- CreateTable
CREATE TABLE "_beemeral_user_to_project" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateTable
CREATE TABLE "_beemeral_user_to_collection" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateTable
CREATE TABLE "_beemeral_user_to_asset" (
    "A" TEXT NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "_beemeral_user_to_project_AB_unique" ON "_beemeral_user_to_project"("A", "B");

-- CreateIndex
CREATE INDEX "_beemeral_user_to_project_B_index" ON "_beemeral_user_to_project"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_beemeral_user_to_collection_AB_unique" ON "_beemeral_user_to_collection"("A", "B");

-- CreateIndex
CREATE INDEX "_beemeral_user_to_collection_B_index" ON "_beemeral_user_to_collection"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_beemeral_user_to_asset_AB_unique" ON "_beemeral_user_to_asset"("A", "B");

-- CreateIndex
CREATE INDEX "_beemeral_user_to_asset_B_index" ON "_beemeral_user_to_asset"("B");

-- AddForeignKey
ALTER TABLE "_beemeral_user_to_project" ADD CONSTRAINT "_beemeral_user_to_project_A_fkey" FOREIGN KEY ("A") REFERENCES "beemeral_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_beemeral_user_to_project" ADD CONSTRAINT "_beemeral_user_to_project_B_fkey" FOREIGN KEY ("B") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_beemeral_user_to_collection" ADD CONSTRAINT "_beemeral_user_to_collection_A_fkey" FOREIGN KEY ("A") REFERENCES "beemeral_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_beemeral_user_to_collection" ADD CONSTRAINT "_beemeral_user_to_collection_B_fkey" FOREIGN KEY ("B") REFERENCES "collections"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_beemeral_user_to_asset" ADD CONSTRAINT "_beemeral_user_to_asset_A_fkey" FOREIGN KEY ("A") REFERENCES "assets"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_beemeral_user_to_asset" ADD CONSTRAINT "_beemeral_user_to_asset_B_fkey" FOREIGN KEY ("B") REFERENCES "beemeral_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
