<div align="center">

# 🌻 BloomWithMe

### A Full-Stack Handmade Flower Boutique

A modern, interactive and secure web experience for discovering handcrafted flowers, personalized gifts and custom floral creations.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Website-E98CA8?style=for-the-badge)](https://bloom-with-me-gamma.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/rushiyadav9179/BloomWithMe/tree/development-v2)

![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)

<img src="./public/images/hero-bouquet.webp" width="300" alt="BloomWithMe handmade sunflower bouquet" />

</div>

---

## 📖 Project Overview

BloomWithMe is a full-stack web application designed for a handmade floral gifting business.

The platform combines an immersive visual experience, interactive 3D elements, product discovery, personalized gift recommendations and secure customer authentication.

The project evolved from a static frontend showcase into a deployed full-stack application with a dedicated REST API, PostgreSQL database and server-managed authentication.

## 🌐 Live Deployment

| Service | URL |
|---|---|
| Frontend | [BloomWithMe V2](https://bloom-with-me-gamma.vercel.app/) |
| Backend API | [BloomWithMe API](https://bloomwithme-api.onrender.com/) |
| API Health | [Health Check](https://bloomwithme-api.onrender.com/api/health) |
| Original V1 | [GitHub Pages](https://rushiyadav9179.github.io/BloomWithMe/) |

## ✨ Key Features

### Customer Experience

- Responsive, mobile-friendly boutique website.
- Interactive 3D bee with cursor-following animations.
- Product search and category-based filtering.
- Product quick-view dialogs and image galleries.
- Personalized floral gift recommendations.
- Custom gift request builder.
- Instagram-based order inquiries.
- Interactive reviews and brand storytelling.
- Accessible dialogs and reduced-motion support.

### Authentication and Customer Accounts

- Google OAuth 2.0 authentication with PKCE.
- Passwordless email OTP authentication.
- Secure server-managed authentication cookies.
- Access token and refresh token lifecycle management.
- Automatic session restoration and token refresh.
- Customer profiles with verified email information.
- Secure logout and session revocation.
- Guest browsing without mandatory registration.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Styling | Tailwind CSS, CSS Design System |
| Animations | Framer Motion |
| 3D Experience | Spline |
| Backend | Node.js, Express.js, TypeScript |
| Database | PostgreSQL |
| Authentication | Supabase Auth, Google OAuth, Email OTP |
| Validation | Zod |
| Security | Helmet, CORS, HttpOnly Cookies, Rate Limiting, RLS |
| Image Optimization | Sharp, WebP |
| Code Quality | TypeScript, Oxlint |
| Deployment | Vercel, Render, Supabase |
| Version Control | Git, GitHub |

## 🏗️ System Architecture

```mermaid
flowchart TD
    U[Customer Browser] --> F[React Frontend - Vercel]
    F --> P[Same-Origin API Proxy]
    P --> B[Express REST API - Render]
    B --> M[Security and Validation Middleware]
    M --> A[Supabase Authentication]
    M --> D[(PostgreSQL Database)]
    A --> G[Google OAuth]
    A --> E[Email OTP]
    A --> D
    D --> R[Row Level Security]
```

The frontend communicates with the backend through a same-origin API proxy, allowing secure cookie-based authentication without exposing session tokens to frontend JavaScript.

## 🔐 Security Architecture

| Security Mechanism | Implementation |
|---|---|
| Session Protection | HttpOnly authentication cookies |
| HTTPS Protection | Secure cookies in production |
| Cookie Policy | SameSite=Lax |
| OAuth Security | PKCE authorization flow |
| CSRF Mitigation | Trusted-origin and content-type validation |
| Database Security | PostgreSQL Row Level Security |
| API Protection | Endpoint-specific and global rate limiting |
| Input Validation | Zod schemas |
| Security Headers | Helmet middleware |
| Secret Management | Environment variables |
| Error Handling | Sanitized API error responses |

Customer profile access is restricted to the authenticated owner through database-level policies.

Authentication credentials and private environment files are excluded from version control.

## ⚡ Performance Optimization

The project includes several performance improvements:

- Conversion of seven PNG assets into optimized WebP images.
- Approximately 80% reduction in the combined size of converted images.
- Preservation of image dimensions and transparency.
- Lazy-loaded authentication and product dialogs.
- Lazy-loaded image galleries and below-the-fold images.
- Prioritized hero image loading.
- Deferred loading of the interactive 3D bee.
- Viewport-aware animation execution.
- Reduced-motion and page-visibility support.
- Error boundaries for dynamically loaded components.

### Image Optimization Results

| Metric | Before | After |
|---|---:|---:|
| Converted Image Assets | 5.53 MiB | 1.10 MiB |
| Image Size Reduction | - | Approximately 80% |
| Storage Saved | - | 4.42 MiB |

These figures represent the converted image assets, not total page-load time.

## 📁 Project Structure

```text
BloomWithMe/
├── public/
│   └── images/
├── src/
│   ├── components/
│   │   ├── auth/
│   │   ├── common/
│   │   ├── layout/
│   │   └── sections/
│   ├── context/
│   ├── hooks/
│   ├── lib/
│   ├── styles/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── .env.example
│   └── package.json
├── supabase/
│   └── migrations/
├── .github/
│   └── workflows/
├── .env.example
├── vite.config.ts
├── vercel.json
├── package.json
└── README.md
```

## 🔌 REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | API health check |
| POST | `/api/auth/otp/send` | Request email verification code |
| POST | `/api/auth/otp/verify` | Verify OTP and authenticate |
| POST | `/api/auth/google` | Initiate Google OAuth |
| GET | `/api/auth/callback` | Handle OAuth callback |
| GET | `/api/auth/me` | Retrieve authenticated profile |
| POST | `/api/auth/refresh` | Refresh authentication session |
| POST | `/api/auth/logout` | Revoke session and clear cookies |

## 🚀 Getting Started

### Prerequisites

- Node.js 22.x
- npm
- Git
- Supabase project
- Google OAuth credentials for Google authentication
- SMTP configuration for email OTP delivery

### 1. Clone the Repository

```bash
git clone -b development-v2 https://github.com/rushiyadav9179/BloomWithMe.git
cd BloomWithMe
```

### 2. Install Dependencies

```bash
npm ci
npm --prefix server ci
```

### 3. Configure Environment Variables

Create a root `.env` file using `.env.example`.

```env
VITE_API_BASE_URL=/api
```

Create `server/.env` using `server/.env.example`.

```env
NODE_ENV=development
PORT=4000
HOST=127.0.0.1
CLIENT_URL=http://localhost:5173
CLIENT_PATH=/BloomWithMe/
TRUST_PROXY_HOPS=0
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

Replace the Supabase placeholders with your project configuration.

Never commit private environment files or credentials.

### 4. Configure Supabase

- Apply the SQL migration in `supabase/migrations/` to a fresh database.
- Enable email authentication.
- Configure email templates to deliver OTP codes.
- Configure an SMTP provider.
- Enable and configure the Google authentication provider.
- Set the local Site URL to `http://localhost:5173/BloomWithMe/`.
- Allow the redirect URL `http://localhost:5173/api/auth/callback`.
- Configure the Supabase OAuth callback in Google Cloud Console.

### 5. Start the Backend

Open a terminal:

```bash
npm --prefix server run dev
```

Backend URL: `http://localhost:4000`

### 6. Start the Frontend

Open another terminal:

```bash
npm run dev
```

Frontend URL: `http://localhost:5173/BloomWithMe/`

## 🧪 Build and Verification

### Frontend

```bash
npx tsc -b
npm run lint
npm run build
```

### Backend

```bash
npm --prefix server run typecheck
npm --prefix server run build
```

### Dependency Audits

```bash
npm audit
npm --prefix server audit
```

## ✅ Production Verification

The deployed application has passed manual production authentication checks and 11 API verification checks covering:

- API availability.
- Unauthorized profile access.
- Unauthorized session refresh.
- Invalid email and OTP rejection.
- Untrusted-origin rejection.
- Missing-origin rejection.
- Invalid API route handling.
- Production authentication cookie inspection.
- API security header inspection.

These checks are manual verification results and do not represent a comprehensive automated security audit.

## ☁️ Deployment Architecture

| Component | Platform |
|---|---|
| Frontend | Vercel |
| REST API | Render |
| PostgreSQL Database | Supabase |
| Authentication | Supabase Auth |
| Original Website | GitHub Pages |
| Source Control | GitHub |

The production frontend uses Vercel rewrites to forward API requests to the Render backend.

Production authentication uses HTTPS and secure HttpOnly cookies.

### Deployment Considerations

- Render free instances may experience cold-start delays.
- Google OAuth availability depends on the configured consent-screen publishing status.
- Production email delivery requires a properly configured SMTP provider.
- Large Spline runtime assets remain an area for future optimization.

## 🌿 Branch Strategy

| Branch | Purpose |
|---|---|
| `main` | Original V1 website hosted on GitHub Pages |
| `development-v2` | Full-stack V2 hosted on Vercel and Render |

The original website is preserved independently from the upgraded full-stack application.

## 🗺️ Future Roadmap

- [x] Responsive boutique website
- [x] Interactive 3D experience
- [x] Product discovery and filtering
- [x] Custom gift request builder
- [x] REST API backend
- [x] PostgreSQL database integration
- [x] Google OAuth authentication
- [x] Passwordless email OTP
- [x] Customer profile management
- [x] Security middleware and RLS
- [x] Performance optimization
- [x] Production deployment
- [ ] Shopping cart
- [ ] Order management system
- [ ] Payment gateway integration
- [ ] Administrative dashboard
- [ ] Automated integration and end-to-end testing
- [ ] Advanced product and inventory management

## 👨‍💻 Developer

### Rushikesh Yadav

**Full-Stack & AI Application Developer**

Focused on building modern web applications, scalable backend systems, AI-powered applications, intelligent automation and secure digital experiences.

**Technical Interests**

React · TypeScript · Java · Node.js · PostgreSQL · Generative AI · Agentic AI · LLMs · RAG · Vector Databases

[![GitHub](https://img.shields.io/badge/GitHub-rushiyadav9179-181717?style=for-the-badge&logo=github)](https://github.com/rushiyadav9179)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/rushikesh-yadav-b7353a24b/)

---

<div align="center">

### 🌻 A little happiness, handmade with love.

Designed and developed by **Rushikesh Yadav**

</div>