/*
  Warnings:

  - The primary key for the `beemeral_users` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `beemeral_users` table. All the data in the column will be lost.
  - The required column `user_id` was added to the `beemeral_users` table with a prisma-level default value. This is not possible if the table is not empty. Please add this column as optional, then populate it before making it required.

*/
-- DropForeignKey
ALTER TABLE "_beemeral_user_to_asset" DROP CONSTRAINT "_beemeral_user_to_asset_B_fkey";

-- DropForeignKey
ALTER TABLE "_beemeral_user_to_collection" DROP CONSTRAINT "_beemeral_user_to_collection_A_fkey";

-- DropForeignKey
ALTER TABLE "_beemeral_user_to_project" DROP CONSTRAINT "_beemeral_user_to_project_A_fkey";

-- DropForeignKey
ALTER TABLE "assets" DROP CONSTRAINT "assets_uploader_id_fkey";

-- DropForeignKey
ALTER TABLE "collections" DROP CONSTRAINT "collections_creator_id_fkey";

-- DropForeignKey
ALTER TABLE "projects" DROP CONSTRAINT "projects_creator_id_fkey";

-- AlterTable
ALTER TABLE "_beemeral_user_to_asset" ALTER COLUMN "B" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "_beemeral_user_to_collection" ALTER COLUMN "A" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "_beemeral_user_to_project" ALTER COLUMN "A" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "assets" ALTER COLUMN "uploader_id" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "beemeral_users" DROP CONSTRAINT "beemeral_users_pkey",
DROP COLUMN "id",
ADD COLUMN     "user_id" TEXT NOT NULL,
ADD CONSTRAINT "beemeral_users_pkey" PRIMARY KEY ("user_id");

-- AlterTable
ALTER TABLE "collections" ALTER COLUMN "creator_id" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "projects" ALTER COLUMN "creator_id" SET DATA TYPE TEXT;

-- AddForeignKey
ALTER TABLE "beemeral_users" ADD CONSTRAINT "beemeral_users_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_creator_id_fkey" FOREIGN KEY ("creator_id") REFERENCES "beemeral_users"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "collections" ADD CONSTRAINT "collections_creator_id_fkey" FOREIGN KEY ("creator_id") REFERENCES "beemeral_users"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "assets" ADD CONSTRAINT "assets_uploader_id_fkey" FOREIGN KEY ("uploader_id") REFERENCES "beemeral_users"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_beemeral_user_to_project" ADD CONSTRAINT "_beemeral_user_to_project_A_fkey" FOREIGN KEY ("A") REFERENCES "beemeral_users"("user_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_beemeral_user_to_collection" ADD CONSTRAINT "_beemeral_user_to_collection_A_fkey" FOREIGN KEY ("A") REFERENCES "beemeral_users"("user_id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_beemeral_user_to_asset" ADD CONSTRAINT "_beemeral_user_to_asset_B_fkey" FOREIGN KEY ("B") REFERENCES "beemeral_users"("user_id") ON DELETE CASCADE ON UPDATE CASCADE;
