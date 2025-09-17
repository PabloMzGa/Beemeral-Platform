-- CreateEnum
CREATE TYPE "AssetType" AS ENUM ('DOCUMENT', 'IMAGE', 'THREE_D', 'TEXTURE', 'AUDIO', 'VIDEO', 'PROJECT_FILE', 'LIBRARY', 'SCRIPT', 'SPRITE');

-- CreateTable
CREATE TABLE "User" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "session_cookie" TEXT NOT NULL,
    "tier" INTEGER NOT NULL,
    "isNewUser" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Project" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "creatorId" INTEGER NOT NULL,

    CONSTRAINT "Project_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Asset" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "fileSize" INTEGER NOT NULL,
    "thumbnailSize" INTEGER,
    "file_extension" TEXT NOT NULL,
    "uploaderId" INTEGER NOT NULL,
    "uploadDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "assetType" "AssetType" NOT NULL,
    "assetInfo3DId" TEXT,
    "assetInfoImageId" TEXT,

    CONSTRAINT "Asset_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AssetInfo_3D" (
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

    CONSTRAINT "AssetInfo_3D_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AssetInfo_Image" (
    "id" TEXT NOT NULL,

    CONSTRAINT "AssetInfo_Image_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_UserToProject" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateTable
CREATE TABLE "_AssetToProject" (
    "A" TEXT NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateTable
CREATE TABLE "_UserToAsset" (
    "A" TEXT NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "Asset_assetInfo3DId_key" ON "Asset"("assetInfo3DId");

-- CreateIndex
CREATE UNIQUE INDEX "Asset_assetInfoImageId_key" ON "Asset"("assetInfoImageId");

-- CreateIndex
CREATE UNIQUE INDEX "_UserToProject_AB_unique" ON "_UserToProject"("A", "B");

-- CreateIndex
CREATE INDEX "_UserToProject_B_index" ON "_UserToProject"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_AssetToProject_AB_unique" ON "_AssetToProject"("A", "B");

-- CreateIndex
CREATE INDEX "_AssetToProject_B_index" ON "_AssetToProject"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_UserToAsset_AB_unique" ON "_UserToAsset"("A", "B");

-- CreateIndex
CREATE INDEX "_UserToAsset_B_index" ON "_UserToAsset"("B");

-- AddForeignKey
ALTER TABLE "Project" ADD CONSTRAINT "Project_creatorId_fkey" FOREIGN KEY ("creatorId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Asset" ADD CONSTRAINT "Asset_uploaderId_fkey" FOREIGN KEY ("uploaderId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Asset" ADD CONSTRAINT "Asset_assetInfo3DId_fkey" FOREIGN KEY ("assetInfo3DId") REFERENCES "AssetInfo_3D"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Asset" ADD CONSTRAINT "Asset_assetInfoImageId_fkey" FOREIGN KEY ("assetInfoImageId") REFERENCES "AssetInfo_Image"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_UserToProject" ADD CONSTRAINT "_UserToProject_A_fkey" FOREIGN KEY ("A") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_UserToProject" ADD CONSTRAINT "_UserToProject_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_AssetToProject" ADD CONSTRAINT "_AssetToProject_A_fkey" FOREIGN KEY ("A") REFERENCES "Asset"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_AssetToProject" ADD CONSTRAINT "_AssetToProject_B_fkey" FOREIGN KEY ("B") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_UserToAsset" ADD CONSTRAINT "_UserToAsset_A_fkey" FOREIGN KEY ("A") REFERENCES "Asset"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_UserToAsset" ADD CONSTRAINT "_UserToAsset_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
