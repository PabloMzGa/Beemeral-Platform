/*
  Warnings:

  - You are about to drop the column `email` on the `beemeral_users` table. All the data in the column will be lost.
  - You are about to drop the column `is_new_user` on the `beemeral_users` table. All the data in the column will be lost.
  - You are about to drop the column `password` on the `beemeral_users` table. All the data in the column will be lost.
  - You are about to drop the column `session_cookie` on the `beemeral_users` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "beemeral_users_email_key";

-- DropIndex
DROP INDEX "beemeral_users_session_cookie_key";

-- AlterTable
ALTER TABLE "beemeral_users" DROP COLUMN "email",
DROP COLUMN "is_new_user",
DROP COLUMN "password",
DROP COLUMN "session_cookie";
