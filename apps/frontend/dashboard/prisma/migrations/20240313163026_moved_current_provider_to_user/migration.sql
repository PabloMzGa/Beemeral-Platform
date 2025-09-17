/*
  Warnings:

  - You are about to drop the column `current_provider` on the `sessions` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "sessions" DROP COLUMN "current_provider";

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "current_provider" "provider";
