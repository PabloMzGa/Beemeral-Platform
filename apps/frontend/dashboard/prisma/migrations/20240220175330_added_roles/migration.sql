/*
  Warnings:

  - You are about to drop the column `is_new_user` on the `users` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "users" DROP COLUMN "is_new_user",
ADD COLUMN     "role" TEXT DEFAULT 'new_user';
