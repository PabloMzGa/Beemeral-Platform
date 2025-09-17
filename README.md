# Beemeral Platform

> **⚠️ PORTFOLIO PROJECT NOTICE**
>
> This project is part of a development portfolio and is **NOT PRODUCTION READY**. Development was halted and this repository serves as a demonstration of technical capabilities and architectural decisions. While the codebase contains advanced features and integrations, it should not be used in production environments without significant additional development, testing, and security hardening.

A complete creative workflow management platform that handles 3D asset management, project organization, and subscription-based services. Built with modern web technologies including Next.js 14, Express.js, PostgreSQL, and advanced 3D file processing with Blender integration.

![Beemeral Logo](media/BeemeralBanner.png)

## 📑 Table of Contents

- [🏗️ Project Architecture](#️-project-architecture)
- [🚀 Applications Overview](#-applications-overview)
- [🛠 Tech Stack](#-tech-stack)
- [⚡ Quick Start](#-quick-start)
- [📚 Documentation](#-documentation)
- [🔧 Development Environment](#-development-environment)
- [🌐 Application URLs](#-application-urls)
- [🎯 Key Features](#-key-features)
- [📊 Project Status](#-project-status)
- [👥 Authors](#-authors)
- [📄 License](#-license)

## 🏗️ Project Architecture

```
Beemeral-Platform/
├── apps/
│   ├── frontend/
│   │   ├── landing/          # Landing Page (Port 3000)
│   │   └── dashboard/        # Main Dashboard (Port 3001)
│   └── api/                  # Backend API (Port 3501)
├── media/                    # Shared media assets
└── README.md                 # This file
```

## 🚀 Applications Overview

### 🌐 [Landing Page](./apps/frontend/landing/)
**Modern marketing website with authentication**
- Next.js 14 with App Router
- NextAuth.js authentication system
- Stripe payment integration
- Responsive design with Mantine UI
- SEO optimized and mobile-first

**[📖 View Landing Page Documentation →](./apps/frontend/landing/README.md)**

---

### 🖥️ [Dashboard Application](./apps/frontend/dashboard/)
**Main application for asset and project management**
- 3D asset upload and management
- Project organization and collaboration
- Real-time file processing
- Advanced analytics and charts
- Subscription and payment management

**[📖 View Dashboard Documentation →](./apps/frontend/dashboard/README.md)**

---

### 🔌 [Backend API](./apps/api/)
**Powerful file processing and asset management API**
- Blender integration for 3D file analysis
- AWS S3 cloud storage with presigned URLs
- Automatic thumbnail generation
- PostgreSQL database with Prisma ORM
- Session validation and CSRF protection

**[📖 View API Documentation →](./apps/api/README.md)**

## 🛠 Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **UI Library**: Mantine UI 7.6.2 + Tailwind CSS
- **Authentication**: NextAuth.js 4.24.6
- **State Management**: React Context + Hooks
- **Charts**: Mantine Charts & Nivo
- **Payments**: Stripe Integration

### Backend
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **File Storage**: AWS S3 with SDK v3
- **File Processing**: Blender + Python scripts
- **Image Processing**: Sharp
- **Authentication**: NextAuth session validation

### Infrastructure
- **Database**: PostgreSQL
- **Cloud Storage**: AWS S3
- **3D Processing**: Blender 3D
- **Development**: Docker ready
- **Deployment**: Vercel (Frontend) + Railway/Render (Backend)

## ⚡ Quick Start

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL database
- AWS S3 bucket configured
- Blender installed (for API)

### 🚀 Run All Services

1. **Clone and setup**
   ```bash
   git clone <repository-url>
   cd Beemeral-Platform
   ```

2. **Install dependencies**
   ```bash
   # Landing Page
   cd apps/frontend/landing && npm install

   # Dashboard
   cd ../dashboard && npm install

   # API
   cd ../../api && npm install
   ```

3. **Configure environment variables**

   Each application requires specific environment variables. Copy the example files and configure them:

   ```bash
   # Copy example files in each application
   cp apps/frontend/landing/.env.local.example apps/frontend/landing/.env.local
   cp apps/frontend/dashboard/.env.local.example apps/frontend/dashboard/.env.local
   cp apps/api/.env.example apps/api/.env
   ```

   **🔧 Required Configuration:**

   **Database (All Applications)**
   - PostgreSQL connection string (shared across all apps)
   - Create database: `beemeral_database`

   **Landing Page Specific**
   - Google OAuth credentials (for Google Sign-In)
   - Email server configuration (for Magic Link auth)
   - Stripe keys (for subscription payments)

   **Dashboard Specific**
   - AWS S3 credentials (for file uploads)
   - Storage limits per tier
   - API endpoint configuration

   **API Specific**
   - AWS S3 configuration (for file processing)
   - Storage tier limits
   - CORS origins for frontend apps

   📖 **Detailed configuration guides available in each application's README.**

4. **Run development servers**
   ```bash
   # Terminal 1 - Landing Page
   cd apps/frontend/landing && npm run dev

   # Terminal 2 - Dashboard
   cd apps/frontend/dashboard && npm run dev

   # Terminal 3 - API
   cd apps/api && npm run dev
   ```

## 📚 Documentation

Each application has comprehensive documentation with installation guides, API references, and technical details:

| Application | Description | Documentation |
|-------------|-------------|---------------|
| 🌐 **Landing Page** | Marketing website with auth | [📖 Landing README](./apps/frontend/landing/README.md) |
| 🖥️ **Dashboard** | Main application UI | [📖 Dashboard README](./apps/frontend/dashboard/README.md) |
| 🔌 **API** | Backend services | [📖 API README](./apps/api/README.md) |

## 🔧 Development Environment

### Development URLs
- **Landing Page**: http://localhost:3000
- **Dashboard**: http://localhost:3001
- **Backend API**: http://localhost:3501

### Required Services
- PostgreSQL database (shared across applications)
- AWS S3 bucket for file storage
- Blender installation for 3D processing
- Stripe account for payments (optional for development)

### Environment Configuration
Each application requires specific environment variables. Check the respective documentation for complete setup instructions.

## 🌐 Application URLs

### Development
| Service | URL | Purpose |
|---------|-----|---------|
| Landing | `http://localhost:3000` | Marketing & Auth |
| Dashboard | `http://localhost:3001` | Main Application |
| API | `http://localhost:3501` | Backend Services |

### Production (Example)
| Service | URL | Purpose |
|---------|-----|---------|
| Landing | `https://beemeral.com` | Marketing Site |
| Dashboard | `https://app.beemeral.com` | Web Application |
| API | `https://api.beemeral.com` | Backend Services |

## 🎯 Key Features

### 🎨 Creative Workflow Management
- **3D Asset Processing**: Upload, analyze, and process 3D models
- **Project Organization**: Organize assets into projects and collections
- **Collaboration Tools**: Share projects and manage team access
- **Version Control**: Track asset versions and changes

### 💼 Subscription Business Model
- **Tiered Plans**: Indie, Pro, and Advanced subscription levels
- **Storage Limits**: Different storage quotas per plan
- **Payment Processing**: Complete Stripe integration
- **Usage Analytics**: Track storage and processing usage

### 🔧 Technical Capabilities
- **Advanced 3D Analysis**: Blender integration for geometry analysis
- **Cloud Storage**: AWS S3 with automatic CDN distribution
- **Real-time Processing**: Background file processing and thumbnail generation
- **Responsive Design**: Works across desktop, tablet, and mobile devices

## 📊 Project Status

**Current Status**: Portfolio/Demo Project ⚠️

This project was developed as a comprehensive demonstration of full-stack development capabilities and modern web architecture patterns. While functional, it is not production-ready and serves primarily as a portfolio piece.

### ✅ Completed Features
- Complete authentication system with multiple providers
- 3D file upload and processing pipeline
- Real-time thumbnail generation
- Payment integration with Stripe
- Responsive UI across all devices
- Database schema and migrations
- Cloud storage integration

### 🚧 Development Notes
- Project development was halted for portfolio purposes
- Contains advanced architectural patterns and integrations
- Demonstrates proficiency in modern web development stack
- Includes complex 3D processing and file handling workflows

## 👥 Authors

**[Pablo Martínez García](https://www.linkedin.com/in/pablo-martinezgarcia/)**
- Lead Developer & System Architect
- Full-stack development and project architecture
- Backend API development and 3D processing integration
- Database design and cloud infrastructure setup

**[Francisco Calderón Reyes](https://www.linkedin.com/in/soycalderonreyes/)**
- UI/UX Designer
- User interface design and user experience optimization
- Visual design and branding elements

## 📄 License

**Proprietary Software License**

© 2024 Beemeral S.L. All rights reserved.

This software and associated documentation files (the "Software") are proprietary and confidential to Beemeral S.L. This repository is made available solely for portfolio demonstration purposes and educational review.

### ❌ Restrictions

- **No Distribution**: You may not distribute, publish, or share this software
- **No Commercial Use**: Commercial use of this software is strictly prohibited
- **No Modification**: You may not modify, adapt, or create derivative works
- **Portfolio Use Only**: This code is displayed solely for demonstrating technical capabilities

### ✅ Permitted Uses

- **View Source Code**: For educational and portfolio review purposes only
- **Technical Assessment**: For evaluating development skills and code quality
- **Learning Reference**: As a reference for development patterns and architecture

---

*This repository serves as a portfolio demonstration and does not grant any rights to use, modify, or distribute the contained software.*


