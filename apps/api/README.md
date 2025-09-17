# Beemeral API

> **⚠️ PORTFOLIO PROJECT NOTICE**
>
> This project is part of a development portfolio and is **NOT PRODUCTION READY**. Development was halted and this repository serves as a demonstration of technical capabilities and architectural decisions. While the codebase contains advanced features and integrations, it should not be used in production environments without significant additional development, testing, and security hardening.

The backend API for Beemeral Platform - a powerful file processing and asset management API that handles 3D model analysis, thumbnail generation, cloud storage integration, and real-time file processing. Built with Express.js and integrated with Blender for advanced 3D file processing.

![Beemeral Logo](../../media/BeemeralBanner.png)

## 📑 Table of Contents

- [🚀 Features](#-features)
- [🛠 Tech Stack](#-tech-stack)
- [📦 Installation](#-installation)
- [🏗 Project Structure](#-project-structure)
- [🔌 API Endpoints](#-api-endpoints)
- [🎯 Core Features](#-core-features)
- [🔐 Authentication & Security](#-authentication--security)
- [💾 Database Integration](#-database-integration)
- [⚡ Performance Optimizations](#-performance-optimizations)
- [🔧 Development](#-development)
- [🔗 Integration with Frontend](#-integration-with-frontend)
- [📊 Monitoring & Logging](#-monitoring--logging)
- [🚀 Deployment](#-deployment)
- [👥 Authors](#-authors)
- [📄 License](#-license)

## 🚀 Features

- **3D File Processing**: Advanced Blender integration for 3D model analysis and conversion
- **Automatic Thumbnail Generation**: Real-time preview generation for 3D assets
- **Cloud Storage Integration**: AWS S3 upload and management with presigned URLs
- **Multi-format Support**: Handles .blend, .fbx, .obj, .gltf and other 3D formats
- **Geometry Analysis**: Vertex counting, triangle analysis, and mesh validation
- **Session Validation**: NextAuth.js session verification and CSRF protection
- **File Upload Processing**: Secure multipart file upload with validation
- **Database Integration**: PostgreSQL with Prisma ORM for metadata storage

## 🛠 Tech Stack

- **Framework**: Express.js with TypeScript
- **3D Processing**: Blender 3D with Python scripts
- **File Storage**: AWS S3 with SDK v3
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js session validation
- **File Upload**: Multer for multipart handling
- **Image Processing**: Sharp for image optimization
- **Security**: CSRF protection and session validation

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Beemeral-Platform/apps/api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Blender** (Required for 3D processing)
   ```bash
   # Ubuntu/Debian
   sudo apt update && sudo apt install blender

   # macOS with Homebrew
   brew install --cask blender

   # Verify installation
   blender --version
   ```

4. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

   Configure your environment:
   ```bash
   # Database (Shared with frontend apps)
   DATABASE_URL=postgresql://username:password@localhost:5432/beemeral_db

   # AWS S3 Configuration
   AWS_ACCESS_KEY_ID=your_access_key_id
   AWS_SECRET_ACCESS_KEY=your_secret_access_key
   AWS_BUCKET_NAME=your-bucket-name
   AWS_REGION=eu-south-2

   # Server Configuration
   PORT=3501
   NODE_ENV=development

   # Storage Limits by Tier (in GB)
   INDIE_MAX_STORAGE_GB=10
   PRO_MAX_STORAGE_GB=50
   ADVANCED_MAX_STORAGE_GB=100

   # CORS Origins (Frontend URLs)
   CORS_ORIGIN_LANDING=http://localhost:3000
   CORS_ORIGIN_DASHBOARD=http://localhost:3001
   CORS_ORIGIN_PRODUCTION=https://app.beemeral.com
   ```5. **Set up database**
   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

6. **Create temp directories**
   ```bash
   mkdir temp_files
   chmod 755 temp_files
   ```

7. **Run the development server**
   ```bash
   npm run dev
   ```

The API will be available at `http://localhost:3501`.

## 🏗 Project Structure

```
apps/api/
├── app.ts                          # Main Express server
├── diagnoser.py                    # Blender 3D analysis script
├── thumbnail_generator.py          # Blender thumbnail generation
├── test.py                        # Testing utilities
├── PrismaClientProvider.ts        # Database client configuration
├── ValidateCurrentUserSession.ts  # Session validation utilities
├── prisma/                        # Database schema and migrations
│   ├── schema.prisma
│   └── migrations/
├── temp_files/                    # Temporary file storage
├── package.json
└── tsconfig.json
```

## 🔌 API Endpoints

### 🔧 File Upload & Processing
Upload and process 3D assets with automatic analysis and thumbnail generation.

```http
POST /post-asset
Content-Type: multipart/form-data
```

**Headers:**
```
Cookie: next-auth.session-token (dev) | __Secure-next-auth.session-token (prod)
x-csrf-token: [csrf-token-value]
```

**Body (multipart/form-data):**
```
file: [3D file] (.blend, .fbx, .obj, .gltf, etc.)
originalName: string (original filename)
projectId: number (target project ID)
uuid: string (generated UUID for temp storage)
```

**Response Success (200):**
```json
{
  "message": "Asset uploaded successfully!",
  "success": true,
  "assetId": "cuid-generated-id",
  "thumbnailUrl": "https://s3-bucket/thumbnail.webp",
  "metadata": {
    "vertexCount": 1247,
    "triangleCount": 2156,
    "faceCount": 1087,
    "sizeMagnitude": 15.67
  }
}
```

**Error Responses:**
```json
// 401 Unauthorized
{
  "message": "Unauthorized",
  "success": false
}

// 413 Payload Too Large
{
  "message": "File too large",
  "success": false
}

// 500 Internal Server Error
{
  "message": "Blender processing failed",
  "success": false
}
```

### 📥 Asset Download
Generate secure download URLs for uploaded assets.

```http
GET /get-asset?id=[asset-id]
```

**Headers:**
```
Cookie: next-auth.session-token (dev) | __Secure-next-auth.session-token (prod)
x-csrf-token: [csrf-token-value]
```

**Query Parameters:**
```
id: string (required) - Asset ID to download
```

**Response Success (200):**
```json
{
  "message": "OK",
  "success": true,
  "url": "https://s3-presigned-url-with-5min-expiry",
  "assetName": "model-name",
  "assetExtension": "blend"
}
```

**Error Responses:**
```json
// 401 Unauthorized - Invalid session or CSRF
{
  "message": "Unauthorized",
  "success": false
}

// 404 Not Found - Asset doesn't exist
{
  "message": "Asset not found",
  "success": false
}

// 403 Forbidden - User doesn't own asset
{
  "message": "Unauthorized",
  "success": false
}
```

### 🔐 Authentication & Security

**Session Validation:**
- Development: `next-auth.session-token` cookie
- Production: `__Secure-next-auth.session-token` cookie
- CSRF Protection: `x-csrf-token` header must match cookie value

**CORS Configuration:**
- `http://localhost:3000` (Landing Page)
- `http://localhost:3001` (Dashboard)
- `https://app.beemeral.com` (Production)

### 🎯 Processing Pipeline

1. **File Upload**: Multer handles multipart upload to temp directory
2. **Session Validation**: NextAuth session verification + CSRF check
3. **File Validation**: Extension and MIME type checking
4. **Blender Analysis**: Python script extracts 3D metadata
5. **Thumbnail Generation**: Sharp creates optimized WebP previews
6. **S3 Upload**: Asset and thumbnail uploaded to cloud storage
7. **Database Storage**: Metadata saved to PostgreSQL via Prisma
8. **Cleanup**: Temporary files removed from server

## 🎯 Core Features

### 3D File Processing Pipeline

1. **File Upload**: Multipart upload with validation
2. **Temporary Storage**: UUID-based temporary file system
3. **Blender Analysis**: Python script execution for geometry analysis
4. **Metadata Extraction**: Vertex counts, triangle counts, mesh validation
5. **Thumbnail Generation**: Automatic preview image creation
6. **Cloud Upload**: S3 upload with organized folder structure
7. **Database Storage**: Metadata and file references stored
8. **Cleanup**: Temporary file removal

### Blender Integration

**Analysis Script (`diagnoser.py`):**
- Geometry validation and analysis
- Vertex and triangle counting
- N-gon detection and reporting
- Mesh triangulation
- Size magnitude calculation
- UV mapping analysis

**Thumbnail Generator (`thumbnail_generator.py`):**
- Automatic camera positioning
- Optimal lighting setup
- High-quality rendering
- WebP format optimization
- Consistent thumbnail sizing

### Security Features

- **Session Validation**: Validates NextAuth.js sessions
- **CSRF Protection**: Token-based CSRF prevention
- **File Type Validation**: MIME type and extension checking
- **Size Limits**: Configurable file size restrictions
- **Path Traversal Protection**: Secure file handling

## 🔐 Authentication & Security

### Session Validation Flow
```typescript
// Extract session cookie
const sessionCookie = req.cookies["next-auth.session-token"];

// Validate CSRF token
const csrfToken = req.cookies["next-auth.csrf-token"];
const csrfFromHeader = req.headers["x-csrf-token"];

// Validate session against database
const validatedUser = await ValidateUserSessionToken(sessionCookie);
```

### Security Headers
```typescript
app.use(cors({
  origin: [
    "http://localhost:3000",    // Landing page
    "http://localhost:3001",    // Dashboard
    "https://app.beemeral.com"  // Production
  ],
  credentials: true
}));
```

## 💾 Database Integration

### Asset Model
```prisma
model Asset {
  id            String      @id @default(cuid())
  name          String
  fileExtension String
  assetType     AssetType
  uploadDate    DateTime    @default(now())
  uploader      BeemeralUser @relation("AssetUploader")
  assetInfo3d   AssetInfo3d?
}

model AssetInfo3d {
  id             String  @id @default(cuid())
  assetId        String  @unique
  vertexCount    BigInt
  triangleCount  BigInt
  faceCount      BigInt
  sizeMagnitude  Float
}
```

### Supported Asset Types
- **3D_MODEL**: .blend, .fbx, .obj, .dae, .gltf, .glb
- **IMAGE**: .png, .jpg, .jpeg, .webp
- **VIDEO**: .mp4, .mov, .avi (future support)

## ⚡ Performance Optimizations

### File Processing
- **Streaming Uploads**: Memory-efficient file handling
- **Asynchronous Processing**: Non-blocking Blender execution
- **Temporary File Management**: Automatic cleanup and optimization
- **Concurrent Processing**: Multiple file processing support

### Cloud Storage
- **Presigned URLs**: Secure, time-limited download links
- **Intelligent Caching**: S3 optimization for frequently accessed files
- **CDN Ready**: Structure optimized for CloudFront integration

### Error Handling
```typescript
// Comprehensive error handling
try {
  const result = await processBlenderFile(filePath);
} catch (error) {
  // Cleanup temporary files
  deletePath(folderPath);

  // Return user-friendly error
  res.status(500).json({
    message: "File processing failed",
    code: error.code,
    success: false
  });
}
```


## 🔧 Development

### Available Scripts

```bash
npm run dev         # Development with nodemon
npm run start       # Production server
npm run local-start # Local production build
npm run build       # TypeScript compilation
```

### Development Environment

1. **Blender Setup**: Ensure Blender is in PATH
2. **Database**: PostgreSQL running locally
3. **S3 Bucket**: AWS S3 bucket configured
4. **Frontend Apps**: Landing and dashboard running for testing

### Testing

```bash
# Test Blender integration
python3 test.py

# Test file upload
curl -X POST http://localhost:3501/post-asset \
  -H "Content-Type: multipart/form-data" \
  -F "file=@test-model.blend" \
  -F "originalName=test-model.blend" \
  -F "projectId=1"
```

## 🔗 Integration with Frontend

### Communication Flow
1. **Dashboard Upload**: User drags file to dashboard
2. **API Processing**: File sent to API for processing
3. **Blender Analysis**: 3D file analyzed and processed
4. **S3 Upload**: File and thumbnail uploaded to cloud
5. **Database Update**: Metadata stored in PostgreSQL
6. **Frontend Update**: Dashboard receives asset information

### CORS Configuration
- **Landing Page**: `http://localhost:3000`
- **Dashboard**: `http://localhost:3001`
- **Production**: `https://app.beemeral.com`



## 📊 Monitoring & Logging

### Built-in Logging
```typescript
console.log("POST /post-asset");
console.log("File processing started:", originalName);
console.log("Blender process finished with code:", exitCode);
```

### Metrics Tracking
- File processing times
- Upload success rates
- Error frequency and types
- Storage usage statistics

## 🚀 Deployment

### Production Environment Variables
```bash
NODE_ENV=production
PORT=3501
DATABASE_URL=postgresql://user:pass@prod-db:5432/beemeral

# Production AWS
AWS_ACCESS_KEY_ID=prod_access_key
AWS_SECRET_ACCESS_KEY=prod_secret_key
AWS_BUCKET_NAME=beemeral-production

# Production CORS
CORS_ORIGIN_PRODUCTION=https://yourdomain.com
```

### Deployment Platforms
- **AWS EC2**: With EBS storage for temp files
- **Google Cloud**: Compute Engine with persistent disks
- **Traditional VPS**: With Docker containerization

### Production Considerations
- Set up proper logging and monitoring
- Configure auto-scaling for high load
- Implement rate limiting for API endpoints
- Set up backup strategies for processed files
- Configure CDN for thumbnail delivery

## 👥 Authors

**[Pablo Martínez García](https://www.linkedin.com/in/pablo-martinezgarcia/)**
- Main Developer & System Architect
- Backend API development and architecture
- Blender integration and 3D processing pipeline
- AWS S3 integration and cloud storage optimization

## 📄 License

**Proprietary Software License**

© 2024 Beemeral S.L. All rights reserved.

This software is proprietary and confidential to Beemeral S.L. This repository is made available solely for portfolio demonstration purposes. No distribution, commercial use, or modification is permitted without explicit written consent from Beemeral S.L.

---
*This repository serves as a portfolio demonstration and does not grant any rights to use, modify, or distribute the contained software.*
