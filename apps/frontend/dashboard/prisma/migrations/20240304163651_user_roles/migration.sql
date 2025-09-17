/*
  Warnings:

  - The `role` column on the `users` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "role" AS ENUM ('NEW_USER', 'DUE_USER', 'ACTIVE_USER', 'GRACEE_USER', 'GONE_USER');

-- AlterTable
ALTER TABLE "users" DROP COLUMN "role",
ADD COLUMN     "role" "role" DEFAULT 'NEW_USER';
