# Beemeral Landing Page

> **⚠️ PORTFOLIO PROJECT NOTICE**
>
> This project is part of a development portfolio and is **NOT PRODUCTION READY**. Development was halted and this repository serves as a demonstration of technical capabilities and architectural decisions. While the codebase contains advanced features and integrations, it should not be used in production environments without significant additional development, testing, and security hardening.

A modern, responsive landing page for Beemeral Platform - a creative workflow management system built with Next.js 14, featuring authentication, pricing tables, and seamless integration with the main dashboard application.

![Beemeral Logo](../../../media/LandingScreenshot.png)

## 📑 Table of Contents

- [🚀 Features](#-features)
- [🛠 Tech Stack](#-tech-stack)
- [📦 Installation](#-installation)
- [🏗 Project Structure](#-project-structure)
- [🎨 UI Components](#-ui-components)
- [🔐 Authentication](#-authentication)
- [💾 Database Schema](#-database-schema)
- [🎯 Key Features](#-key-features)
- [🌐 API Routes](#-api-routes)
- [🔧 Development](#-development)
- [🔗 Integration](#-integration)
- [📱 Mobile Support](#-mobile-support)
- [🎨 Customization](#-customization)
- [📈 Analytics & Monitoring](#-analytics--monitoring)
- [🚀 Deployment](#-deployment)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [🆘 Support](#-support)
- [👥 Authors](#-authors)

## 🚀 Features

- **Modern Landing Page**: Hero section, FAQ, pricing tables, and news section
- **Authentication System**: Complete NextAuth.js integration with multiple providers
- **Responsive Design**: Built with Mantine UI and Tailwind CSS
- **Multi-Provider Auth**: Google OAuth and Email authentication
- **Database Integration**: PostgreSQL with Prisma ORM
- **Payment Integration**: Stripe integration for subscription management
- **TypeScript**: Fully typed codebase for better development experience

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **UI Library**: Mantine UI 7.6.2 + Tailwind CSS
- **Authentication**: NextAuth.js 4.24.6
- **Database**: PostgreSQL with Prisma ORM
- **Payments**: Stripe
- **Animations**: Framer Motion
- **Email**: Nodemailer
- **Charts**: Mantine Charts & Recharts
- **Styling**: SASS + Tailwind CSS

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Beemeral-Platform/apps/frontend/landing
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```

   Fill in your environment variables:
   ```bash
   # NextAuth Configuration
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key

   # Database
   DATABASE_URL=postgresql://username:password@localhost:5432/database_name

   # Google OAuth
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret

   # Email Configuration (Required for Magic Link Authentication)
   EMAIL_SERVER_HOST=smtp.gmail.com
   EMAIL_SERVER_PORT=587
   EMAIL_SERVER_USER=your_email@gmail.com
   EMAIL_SERVER_PASSWORD=your_app_password    # Use App Password for Gmail
   EMAIL_FROM=noreply@beemeral.com

   # Stripe
   STRIPE_SECRET_KEY=sk_test_...
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
   ```

4. **Set up the database**
   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:3000`.

## 🏗 Project Structure

```
apps/frontend/landing/
├── app/
│   ├── _components/          # Reusable UI components
│   │   ├── Footer/          # Landing footer
│   │   ├── HomeContent/     # Main landing sections
│   │   │   ├── Hero.tsx     # Hero section
│   │   │   ├── Faq.tsx      # FAQ section
│   │   │   ├── PricingTable.tsx # Pricing plans
│   │   │   └── News.tsx     # News/blog section
│   │   ├── NavBar/          # Navigation component
│   │   └── Sidebar/         # Mobile sidebar
│   ├── _providers/          # React context providers
│   ├── _utils/              # Utility functions and configs
│   ├── api/                 # API routes (NextAuth, etc.)
│   ├── login/               # Authentication pages
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Homepage
├── prisma/                  # Database schema and migrations
├── public/                  # Static assets
└── package.json
```

## 🎨 UI Components

### Main Sections
- **Hero**: Eye-catching intro with call-to-action
- **Sidekick**: Feature highlights and benefits
- **LogoCarousel**: Partner/client logo showcase
- **PricingTable**: Subscription plans and pricing
- **FAQ**: Frequently asked questions
- **News**: Latest updates and blog posts
- **Footer**: Site links and information

### Authentication Flow
- **Email Magic Links**: Passwordless authentication flow
- **Email Success**: Email verification confirmation and auto-redirect
- **Google Sign-in**: OAuth flow completion

## 🔐 Authentication

The landing page uses NextAuth.js with the following providers:

- **Google OAuth**: Social login with Google accounts
- **Email (Magic Links)**: Passwordless authentication via email verification links
  - Uses SMTP configuration for sending verification emails
  - Custom email templates with branded styling
  - Automatic account linking for security

### Email Authentication Flow
1. User enters email address on login form
2. System sends verification email via configured SMTP server (Gmail recommended)
3. User clicks magic link in email
4. Redirects to `/email_login_success` page with auto-close functionality
5. User is authenticated and redirected based on their role

### SMTP Configuration
The email provider requires SMTP configuration:
```bash
EMAIL_SERVER_HOST=smtp.gmail.com      # SMTP server
EMAIL_SERVER_PORT=587                 # SMTP port
EMAIL_SERVER_USER=your_email@gmail.com # SMTP username
EMAIL_SERVER_PASSWORD=app_password     # App-specific password (for Gmail)
EMAIL_FROM=noreply@beemeral.com       # Sender address
```

**Note**: For Gmail, you need to use an App Password, not your regular password.

### User Roles
- `NEW_USER`: Newly registered users
- `NEW_USER_WITH_USERNAME`: Users who completed profile setup
- `ACTIVE_USER`: Fully activated users (redirected to dashboard)
- `DUE_USER`: Users with payment issues

## 💾 Database Schema

Key models used in the landing page:

```prisma
model User {
  id            String    @id @default(cuid())
  name          String?
  username      String?   @unique
  email         String    @unique
  emailVerified DateTime?
  image         String?
  role          Role      @default(NEW_USER)
  beemeralUser  BeemeralUser?
  // ... auth relations
}

model BeemeralUser {
  id               String  @id @default(cuid())
  userId           String  @unique
  user             User    @relation(fields: [userId], references: [id])
  stripeCustomerId String?
  // ... subscription fields
}
```

## 🎯 Key Features

### Responsive Design
- Mobile-first approach
- Adaptive navigation (desktop nav + mobile sidebar)
- Flexible grid layouts with CSS Grid and Flexbox

### SEO Optimized
- Semantic HTML structure
- Meta tags and descriptions
- OpenGraph integration
- Proper heading hierarchy

### Performance
- Next.js 14 App Router for optimal performance
- Image optimization
- Code splitting and lazy loading
- CSS-in-JS with Mantine's emotion-based styling

### User Experience
- Smooth animations with Framer Motion
- Scroll spy navigation
- Interactive pricing calculator
- Form validation and feedback

## 🌐 API Routes

- `/api/auth/*` - NextAuth.js authentication endpoints
- `/api/stripe/*` - Stripe webhook and payment processing
- `/api/contact` - Contact form submission
- `/api/newsletter` - Newsletter subscription

## 🔧 Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Environment Setup

1. **PostgreSQL**: Ensure PostgreSQL is running locally
2. **Google OAuth**: Configure OAuth app in Google Console
3. **Stripe**: Set up test environment in Stripe Dashboard
4. **Email/SMTP**: Configure SMTP settings for magic link emails
   - **Gmail**: Enable 2FA and create an App Password
   - **Other providers**: Configure SMTP credentials accordingly

### Database Management

```bash
# Run migrations
npx prisma migrate dev

# Reset database
npx prisma migrate reset

# Generate Prisma client
npx prisma generate

# Open Prisma Studio
npx prisma studio
```

## 🔗 Integration

The landing page integrates seamlessly with the main dashboard application:

1. **User Registration**: Users sign up on landing page
2. **Authentication**: Shared NextAuth configuration
3. **Role-based Routing**: Users redirected based on account status
4. **Database Sharing**: Same PostgreSQL database and schema

### Redirection Logic
- `NEW_USER` → Stay on landing for profile completion
- `NEW_USER_WITH_USERNAME` → Stay on landing for activation
- `ACTIVE_USER` or `DUE_USER` → Redirect to dashboard (`http://localhost:3001`)

## 📱 Mobile Support

- Responsive breakpoints for all screen sizes
- Touch-friendly navigation
- Optimized images and assets
- Progressive Web App capabilities

## 🎨 Customization

### Theming
- Mantine UI theme customization in `layout.tsx`
- CSS custom properties in `globals.scss`
- Tailwind configuration in `tailwind.config.ts`

### Content Management
- Static content in component files
- Dynamic content through Prisma models
- News/blog content in dedicated API routes

## 📈 Analytics & Monitoring

Ready for integration with:
- Google Analytics
- Stripe Analytics
- Custom event tracking
- Performance monitoring

## 🚀 Deployment

The landing page is ready for deployment on:

- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- **Traditional hosting** with Node.js

### Environment Variables for Production

Ensure all environment variables are properly set:
- Update `NEXTAUTH_URL` to production domain
- Use production Stripe keys
- Configure production database
- Set up production email service

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is part of the Beemeral Platform. See the main repository for license information.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the FAQ section on the landing page
- Contact the development team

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
