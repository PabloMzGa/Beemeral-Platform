# Beemeral Dashboard

> **⚠️ PORTFOLIO PROJECT NOTICE**
>
> This project is part of a development portfolio and is **NOT PRODUCTION READY**. Development was halted and this repository serves as a demonstration of technical capabilities and architectural decisions. While the codebase contains advanced features and integrations, it should not be used in production environments without significant additional development, testing, and security hardening.

The main application dashboard for Beemeral Platform - a powerful creative workflow management system that handles 3D asset management, project organization, file processing, and subscription management. Built with Next.js 14 and designed for professional creative teams.

![Beemeral Logo](../../../media/DashboardScreenshot.png)

## 📑 Table of Contents

- [🚀 Features](#-features)
- [🛠 Tech Stack](#-tech-stack)
- [📦 Installation](#-installation)
- [🏗 Project Structure](#-project-structure)
- [🎨 Key Components](#-key-components)
- [🔐 Authentication & Authorization](#-authentication--authorization)
- [💾 Database Models](#-database-models)
- [🌐 API Routes](#-api-routes)
- [🎯 Key Features Deep Dive](#-key-features-deep-dive)
- [🔧 Development](#-development)
- [🔗 Integration with Landing Page](#-integration-with-landing-page)
- [📱 Responsive Design](#-responsive-design)
- [🎨 Customization](#-customization)
- [🚀 Performance Optimizations](#-performance-optimizations)
- [📈 Analytics & Monitoring](#-analytics--monitoring)
- [🚀 Deployment](#-deployment)
- [📄 License](#-license)
- [👥 Authors](#-authors)

## 🚀 Features

- **3D Asset Management**: Upload, process, and organize 3D models with automatic thumbnail generation
- **Project Organization**: Create and manage projects with asset collections
- **Advanced File Processing**: Blender integration for 3D file analysis and conversion
- **Cloud Storage**: AWS S3 integration for scalable file storage
- **Payment System**: Complete Stripe integration with subscription management
- **User Management**: Role-based access control and user profiles
- **Analytics Dashboard**: Storage usage, asset counts, and project statistics
- **Drag & Drop Interface**: Intuitive file upload and organization
- **Real-time Updates**: Live asset processing status and notifications

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **UI Library**: Mantine UI 7.6.2 + Custom Components
- **Authentication**: NextAuth.js 4.24.6 (Session validation only)
- **Database**: PostgreSQL with Prisma ORM
- **File Storage**: AWS S3 with presigned URLs
- **Payments**: Stripe with webhook integration
- **3D Processing**: Blender automation with Python scripts
- **Charts**: Nivo Charts & Chart.js
- **File Upload**: React Dropzone
- **Virtualization**: React Window for performance

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Beemeral-Platform/apps/frontend/dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```

   Configure your environment variables:
   ```bash
   # NextAuth Configuration (Session validation only)
   NEXTAUTH_URL=http://localhost:3001
   NEXTAUTH_SECRET=your-secret-key

   # Database (Shared with landing page)
   DATABASE_URL=postgresql://username:password@localhost:5432/database_name

   # Stripe Integration
   STRIPE_SECRET_KEY=sk_test_...
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...

   # AWS S3 Configuration
   AWS_ACCESS_KEY_ID=your_access_key
   AWS_SECRET_ACCESS_KEY=your_secret_key
   NEXT_PUBLIC_AWS_BUCKET_NAME=your-bucket-name

   # Storage Limits by Tier
   NEXT_PUBLIC_INDIE_MAX_FILE_MB=100
   NEXT_PUBLIC_INDIE_MAX_STORAGE_GB=10
   NEXT_PUBLIC_PRO_MAX_FILE_MB=500
   NEXT_PUBLIC_PRO_MAX_STORAGE_GB=50
   NEXT_PUBLIC_ADVANCED_MAX_FILE_MB=1000
   NEXT_PUBLIC_ADVANCED_MAX_STORAGE_GB=100

   # Development Settings
   BYPASS_AUTH=true                              # For development only
   FORBIDDEN_REDIRECT=http://localhost:3000      # Redirect to landing page
   ```

4. **Set up the database** (if not already done)
   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

5. **Set up AWS S3**
   - Create an S3 bucket
   - Configure IAM user with S3 permissions
   - Update environment variables

6. **Install Blender** (for 3D processing)
   ```bash
   # Ubuntu/Debian
   sudo apt install blender

   # macOS with Homebrew
   brew install --cask blender
   ```

7. **Run the development server**
   ```bash
   npm run dev
   ```

The dashboard will be available at `http://localhost:3001`.

## 🏗 Project Structure

```
apps/frontend/dashboard/
├── app/
│   ├── _components/          # Reusable UI components
│   │   ├── Elements/        # Basic UI elements
│   │   │   ├── _NavBar.tsx  # Main navigation
│   │   │   ├── _FeedCard.tsx # Dashboard cards
│   │   │   └── _AssetCard.tsx # Asset display
│   │   └── Views/           # Complex view components
│   ├── _modules/            # Business logic modules
│   │   ├── AssetUpdateTriggerProvider.tsx
│   │   ├── UserInfoProvider.tsx
│   │   ├── ValidateCurrentUserSession.ts
│   │   └── FileTypeHelper.tsx
│   ├── _projects/           # Project management pages
│   ├── _providers/          # React context providers
│   ├── _utils/              # Utility functions
│   ├── api/                 # API routes
│   │   ├── assets/          # Asset management endpoints
│   │   ├── payment/         # Stripe integration
│   │   ├── projects/        # Project management
│   │   └── users/           # User management
│   ├── checkout/            # Payment flows
│   ├── files/               # File management interface
│   ├── user_profile/        # User settings
│   ├── MainLayout.tsx       # Main app layout
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Dashboard home
├── prisma/                  # Database schema (shared)
├── public/                  # Static assets
└── package.json
```

## 🎨 Key Components

### Dashboard Views
- **Home Dashboard**: Overview with statistics and quick actions
- **Asset Library**: Grid view of all 3D assets with filtering and search
- **Project Manager**: Project creation and asset organization
- **File Upload**: Drag & drop interface with progress tracking
- **User Profile**: Account settings and subscription management

### Asset Management
- **3D File Processing**: Automatic Blender analysis for geometry data
- **Thumbnail Generation**: Automatic preview image creation
- **Format Support**: .blend, .fbx, .obj, .gltf, and more
- **Metadata Extraction**: Vertex counts, face counts, file sizes
- **Cloud Storage**: Secure S3 upload with presigned URLs

### Payment Integration
- **Subscription Management**: Stripe customer and subscription handling
- **Payment Methods**: Card management and billing address
- **Tax Compliance**: International tax ID support
- **Usage Tracking**: Storage and asset limits by tier

## 🔐 Authentication & Authorization

The dashboard uses session validation only (authentication handled by landing page):

### Session Validation
- Validates existing NextAuth sessions from shared database
- Role-based access control (NEW_USER, ACTIVE_USER, DUE_USER)
- Automatic redirect to landing page for unauthenticated users

### Development Bypass
```typescript
// For development/testing only
if (process.env.BYPASS_AUTH === 'true') {
  // Creates fake session for testing
  session = {
    user: {
      role: 'ACTIVE_USER',
      username: 'testuser',
      email: 'test@test.com'
    }
  };
}
```

### User Roles & Access
- `NEW_USER`: Redirected to landing page for setup
- `ACTIVE_USER`: Full dashboard access
- `DUE_USER`: Limited access, payment required
- `ADMIN`: Full system access (if implemented)

## 💾 Database Models

Key database models used in the dashboard:

```prisma
model Asset {
  id            String      @id @default(cuid())
  name          String
  fileExtension String
  assetType     AssetType
  uploadDate    DateTime    @default(now())
  users         BeemeralUser[]
  projects      Project[]
  uploader      BeemeralUser @relation("AssetUploader", fields: [uploaderId], references: [id])
  uploaderId    String
  assetInfo3d   AssetInfo3d?
}

model AssetInfo3d {
  id             String  @id @default(cuid())
  assetId        String  @unique
  asset          Asset   @relation(fields: [assetId], references: [id])
  vertexCount    BigInt
  triangleCount  BigInt
  faceCount      BigInt
  sizeMagnitude  Float
}

model Project {
  id          String    @id @default(cuid())
  name        String
  createdAt   DateTime  @default(now())
  assets      Asset[]
  creator     BeemeralUser @relation(fields: [creatorId], references: [id])
  creatorId   String
}
```

## 🌐 API Routes

### Asset Management
- `GET /api/assets/get-assets` - Fetch user assets with pagination
- `GET /api/assets/get-asset-info` - Get detailed asset information
- `GET /api/assets/download-asset` - Generate download links
- `DELETE /api/assets/delete-asset` - Remove assets and cleanup storage

### Project Management
- `GET /api/projects/get-all-projects` - Fetch user projects
- `POST /api/projects/create-project` - Create new projects
- `GET /api/projects/get-project-assets` - Get assets in project

### Payment System
- `GET /api/payment/get-customer-payment-methods` - Fetch payment methods
- `POST /api/payment/set-default-payment-method` - Set default payment
- `POST /api/payment/set-company-info` - Update billing information
- `DELETE /api/payment/remove-payment-method` - Remove payment methods

### User Management
- `GET /api/users/get-current-user-info` - Get user profile and statistics

## 🎯 Key Features Deep Dive

### 3D Asset Processing
The dashboard integrates with Blender for advanced 3D file processing:

1. **File Upload**: Users drag & drop 3D files
2. **Server Processing**: Files sent to `/apps/api/` for Blender analysis
3. **Metadata Extraction**: Vertex counts, geometry analysis, file validation
4. **Thumbnail Generation**: Automatic preview image creation
5. **Cloud Storage**: Secure upload to AWS S3
6. **Database Storage**: Metadata and references stored in PostgreSQL

### Drag & Drop Interface
- React Dropzone integration for intuitive file uploads
- Visual feedback during drag operations
- Progress tracking for large files
- Error handling and validation

### Virtual Scrolling
- React Window for performance with large asset libraries
- Infinite loading for seamless browsing
- Optimized rendering for thousands of assets

### Subscription Management
- Real-time storage usage tracking
- Tier-based limits enforcement
- Automatic billing and payment processing
- International tax compliance

## 🔧 Development

### Available Scripts

```bash
npm run dev        # Start development server on port 3001
npm run build      # Build for production
npm run start      # Start production server on port 3001
npm run lint       # Run ESLint
npm run export     # Export static files (if configured)
```

### Environment Setup

1. **PostgreSQL**: Must be running and configured
2. **AWS S3**: Bucket and IAM user configured
3. **Stripe**: Test environment set up
4. **Blender**: Installed for 3D processing
5. **Landing Page**: Running for authentication

### Development Workflow

1. Start landing page on port 3000
2. Start dashboard on port 3001
3. Enable `BYPASS_AUTH=true` for testing
4. Upload test assets to verify Blender integration
5. Test payment flows with Stripe test cards

## 🔗 Integration with Landing Page

The dashboard seamlessly integrates with the landing page:

### Shared Resources
- **Database**: Same PostgreSQL instance and schema
- **Authentication**: Validates sessions created by landing page
- **User Management**: Shared user and role system

### Communication Flow
1. **User Registration**: Handled by landing page
2. **Authentication**: Sessions created on landing page
3. **Dashboard Access**: Session validation and role-based routing
4. **Logout**: Redirects back to landing page

### Cross-App Navigation
- Authenticated users redirected from landing to dashboard
- Unauthenticated dashboard access redirected to landing
- Seamless user experience between applications

## 📱 Responsive Design

- **Desktop-First**: Optimized for professional workflows
- **Tablet Support**: Touch-friendly interface adaptations
- **Mobile Responsive**: Basic functionality on mobile devices
- **Grid Layouts**: Adaptive asset grid (5-7 columns)

## 🎨 Customization

### Theming
- Mantine UI theme configuration
- CSS custom properties for brand colors
- Consistent spacing and typography

### Asset Display
- Configurable grid layouts
- Custom thumbnail sizes
- Metadata display options

### User Interface
- Customizable dashboard widgets
- Personalized project views
- Flexible navigation options

## 🚀 Performance Optimizations

- **Virtual Scrolling**: Handles large asset libraries
- **Image Optimization**: Automatic WebP thumbnail generation
- **Code Splitting**: Route-based code splitting
- **Caching**: Intelligent API response caching
- **Lazy Loading**: Components and images loaded on demand

## 📈 Analytics & Monitoring

Built-in analytics for:
- Storage usage tracking
- Asset upload statistics
- User engagement metrics
- Performance monitoring
- Error tracking and logging

## 🚀 Deployment

### Environment Variables for Production
```bash
# Update URLs for production
NEXTAUTH_URL=https://app.yourdomain.com
FORBIDDEN_REDIRECT=https://yourdomain.com

# Production database
DATABASE_URL=postgresql://user:pass@prod-db:5432/beemeral_prod

# Production AWS S3
AWS_ACCESS_KEY_ID=prod_access_key
AWS_SECRET_ACCESS_KEY=prod_secret_key
NEXT_PUBLIC_AWS_BUCKET_NAME=beemeral-prod-bucket

# Production Stripe
STRIPE_SECRET_KEY=sk_live_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...

# Disable bypass for production
BYPASS_AUTH=false
```

### Deployment Platforms
- **Vercel**: Optimal for Next.js applications
- **AWS**: Full AWS stack with ECS/Lambda
- **Traditional Hosting**: Node.js compatible servers

### Production Considerations
- Set up proper CORS for API integration
- Configure CDN for static assets
- Set up monitoring and logging
- Configure backup strategies for database and S3


## 👥 Authors

**[Pablo Martínez García](https://www.linkedin.com/in/pablo-martinezgarcia/)**
- Main Developer & Software Architect
- Full-stack development and system design
- User experience designer
- Authentication and payment integration

**[Francisco Calderón Reyes](https://www.linkedin.com/in/soycalderonreyes/)**
- UI/UX Designer
- Interface design and user experience
- Landing page design and optimization

## 📄 License

**Proprietary Software License**

© 2024 Beemeral S.L. All rights reserved.

This software is proprietary and confidential to Beemeral S.L. This repository is made available solely for portfolio demonstration purposes. No distribution, commercial use, or modification is permitted without explicit written consent from Beemeral S.L.

---
*This repository serves as a portfolio demonstration and does not grant any rights to use, modify, or distribute the contained software.*
