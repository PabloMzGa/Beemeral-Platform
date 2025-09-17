-- CreateEnum
CREATE TYPE "provider" AS ENUM ('EMAIL', 'GOOGLE');

-- AlterTable
ALTER TABLE "sessions" ADD COLUMN     "current_provider" "provider";
