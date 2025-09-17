-- CreateEnum
CREATE TYPE "asset_type" AS ENUM ('DOCUMENT', 'IMAGE', 'THREE_D', 'TEXTURE', 'AUDIO', 'VIDEO', 'PROJECT_FILE', 'LIBRARY', 'SCRIPT', 'SPRITE');

-- CreateEnum
CREATE TYPE "role" AS ENUM ('NEW_USER', 'NEW_USER_WITH_USERNAME', 'DUE_USER', 'ACTIVE_USER', 'GRACE_USER', 'GONE_USER');

-- CreateEnum
CREATE TYPE "provider" AS ENUM ('NULL', 'EMAIL', 'GOOGLE');

-- CreateTable
CREATE TABLE "beemeral_users" (
    "id" TEXT NOT NULL,
    "tier" INTEGER NOT NULL,
    "stripe_customer_id" TEXT,
    "storage_used" BIGINT NOT NULL DEFAULT 0,

    CONSTRAINT "beemeral_users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "projects" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "creator_id" TEXT NOT NULL,

    CONSTRAINT "projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "collections" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "creator_id" TEXT NOT NULL,
    "asset_type" "asset_type" NOT NULL,

    CONSTRAINT "collections_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "assets" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "file_size" INTEGER NOT NULL,
    "file_extension" TEXT NOT NULL,
    "upload_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_date" TIMESTAMP(3) NOT NULL,
    "uploader_id" TEXT NOT NULL,
    "asset_type" "asset_type" NOT NULL,
    "asset_info_3d_id" TEXT,
    "asset_info_image_id" TEXT,

    CONSTRAINT "assets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "asset_info_3d" (
    "id" TEXT NOT NULL,
    "triangle_density_value" DOUBLE PRECISION NOT NULL,
    "unoptimized_faces_count" INTEGER NOT NULL,
    "double_vertices_count" INTEGER NOT NULL,
    "vertex_density_value" DOUBLE PRECISION NOT NULL,
    "ngon_count" INTEGER NOT NULL,
    "reversed_faces_count" INTEGER NOT NULL,
    "vertex_count" INTEGER NOT NULL,
    "split_normals_count" INTEGER NOT NULL,
    "uv_vertex_count" INTEGER NOT NULL,
    "size_magnitude" DOUBLE PRECISION NOT NULL,
    "triangle_count" INTEGER NOT NULL,
    "face_count" INTEGER NOT NULL,

    CONSTRAINT "asset_info_3d_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "asset_info_image" (
    "id" TEXT NOT NULL,
    "width" INTEGER NOT NULL,
    "height" INTEGER NOT NULL,
    "channels_count" INTEGER NOT NULL,
    "bit_depth" INTEGER NOT NULL,
    "has_alpha" BOOLEAN,
    "has_interlacing" BOOLEAN,
    "is_power_of_two" BOOLEAN NOT NULL,

    CONSTRAINT "asset_info_image_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "accounts" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "providerAccountId" TEXT NOT NULL,
    "refresh_token" TEXT,
    "access_token" TEXT,
    "expires_at" INTEGER,
    "token_type" TEXT,
    "scope" TEXT,
    "id_token" TEXT,
    "session_state" TEXT,

    CONSTRAINT "accounts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sessions" (
    "id" TEXT NOT NULL,
    "sessionToken" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "expires" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "sessions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "username" VARCHAR(30),
    "email" TEXT,
    "emailVerified" TIMESTAMP(3),
    "image" TEXT,
    "role" "role" DEFAULT 'NEW_USER',
    "current_provider" "provider",

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "verification_tokens" (
    "identifier" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "expires" TIMESTAMP(3) NOT NULL
);

-- CreateTable
CREATE TABLE "_beemeral_user_to_project" (
    "A" TEXT NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateTable
CREATE TABLE "_beemeral_user_to_collection" (
    "A" TEXT NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateTable
CREATE TABLE "_project_to_asset" (
    "A" TEXT NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateTable
CREATE TABLE "_beemeral_user_to_asset" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "_collection_to_asset" (
    "A" TEXT NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "beemeral_users_stripe_customer_id_key" ON "beemeral_users"("stripe_customer_id");

-- CreateIndex
CREATE UNIQUE INDEX "assets_asset_info_3d_id_key" ON "assets"("asset_info_3d_id");

-- CreateIndex
CREATE UNIQUE INDEX "assets_asset_info_image_id_key" ON "assets"("asset_info_image_id");

-- CreateIndex
CREATE UNIQUE INDEX "accounts_provider_providerAccountId_key" ON "accounts"("provider", "providerAccountId");

-- CreateIndex
CREATE UNIQUE INDEX "sessions_sessionToken_key" ON "sessions"("sessionToken");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "verification_tokens_token_key" ON "verification_tokens"("token");

-- CreateIndex
CREATE UNIQUE INDEX "verification_tokens_identifier_token_key" ON "verification_tokens"("identifier", "token");

-- CreateIndex
CREATE UNIQUE INDEX "_beemeral_user_to_project_AB_unique" ON "_beemeral_user_to_project"("A", "B");

-- CreateIndex
CREATE INDEX "_beemeral_user_to_project_B_index" ON "_beemeral_user_to_project"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_beemeral_user_to_collection_AB_unique" ON "_beemeral_user_to_collection"("A", "B");

-- CreateIndex
CREATE INDEX "_beemeral_user_to_collection_B_index" ON "_beemeral_user_to_collection"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_project_to_asset_AB_unique" ON "_project_to_asset"("A", "B");

-- CreateIndex
CREATE INDEX "_project_to_asset_B_index" ON "_project_to_asset"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_beemeral_user_to_asset_AB_unique" ON "_beemeral_user_to_asset"("A", "B");

-- CreateIndex
CREATE INDEX "_beemeral_user_to_asset_B_index" ON "_beemeral_user_to_asset"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_collection_to_asset_AB_unique" ON "_collection_to_asset"("A", "B");

-- CreateIndex
CREATE INDEX "_collection_to_asset_B_index" ON "_collection_to_asset"("B");

-- AddForeignKey
ALTER TABLE "beemeral_users" ADD CONSTRAINT "beemeral_users_id_fkey" FOREIGN KEY ("id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_creator_id_fkey" FOREIGN KEY ("creator_id") REFERENCES "beemeral_users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "collections" ADD CONSTRAINT "collections_creator_id_fkey" FOREIGN KEY ("creator_id") REFERENCES "beemeral_users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "assets" ADD CONSTRAINT "assets_uploader_id_fkey" FOREIGN KEY ("uploader_id") REFERENCES "beemeral_users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "assets" ADD CONSTRAINT "assets_asset_info_3d_id_fkey" FOREIGN KEY ("asset_info_3d_id") REFERENCES "asset_info_3d"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "assets" ADD CONSTRAINT "assets_asset_info_image_id_fkey" FOREIGN KEY ("asset_info_image_id") REFERENCES "asset_info_image"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "accounts" ADD CONSTRAINT "accounts_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_beemeral_user_to_project" ADD CONSTRAINT "_beemeral_user_to_project_A_fkey" FOREIGN KEY ("A") REFERENCES "beemeral_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_beemeral_user_to_project" ADD CONSTRAINT "_beemeral_user_to_project_B_fkey" FOREIGN KEY ("B") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_beemeral_user_to_collection" ADD CONSTRAINT "_beemeral_user_to_collection_A_fkey" FOREIGN KEY ("A") REFERENCES "beemeral_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_beemeral_user_to_collection" ADD CONSTRAINT "_beemeral_user_to_collection_B_fkey" FOREIGN KEY ("B") REFERENCES "collections"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_project_to_asset" ADD CONSTRAINT "_project_to_asset_A_fkey" FOREIGN KEY ("A") REFERENCES "assets"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_project_to_asset" ADD CONSTRAINT "_project_to_asset_B_fkey" FOREIGN KEY ("B") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_beemeral_user_to_asset" ADD CONSTRAINT "_beemeral_user_to_asset_A_fkey" FOREIGN KEY ("A") REFERENCES "assets"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_beemeral_user_to_asset" ADD CONSTRAINT "_beemeral_user_to_asset_B_fkey" FOREIGN KEY ("B") REFERENCES "beemeral_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_collection_to_asset" ADD CONSTRAINT "_collection_to_asset_A_fkey" FOREIGN KEY ("A") REFERENCES "assets"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_collection_to_asset" ADD CONSTRAINT "_collection_to_asset_B_fkey" FOREIGN KEY ("B") REFERENCES "collections"("id") ON DELETE CASCADE ON UPDATE CASCADE;
