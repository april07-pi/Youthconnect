# YouthFlow AI - Replit Configuration

## Overview

YouthFlow AI is an AI-powered micro-enterprise incubator designed for South African youth. The platform provides skills training, job/gig matching, and business starter kits to help young entrepreneurs launch and grow micro-enterprises. It combines real-time market insights with AI-driven recommendations to connect youth with immediate earning opportunities.

**Core Mission**: Train, equip, and connect South African youth to earn immediately through micro-enterprises and gig work.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Technology Stack

**Frontend Framework**: React with TypeScript using Vite as the build tool
- UI Component Library: shadcn/ui (Radix UI primitives)
- Styling: Tailwind CSS with custom Pan-African inspired color palette
- State Management: TanStack Query (React Query) for server state
- Routing: Wouter (lightweight routing)
- Real-time Updates: WebSocket integration for live market data

**Backend Framework**: Express.js with TypeScript
- Runtime: Node.js with ES modules
- API Pattern: RESTful endpoints
- Build Tool: esbuild for server bundling

**Database**: PostgreSQL with Drizzle ORM
- Connection: Neon serverless PostgreSQL (@neondatabase/serverless)
- Schema Management: Drizzle Kit for migrations
- Type Safety: Drizzle Zod for runtime validation

**AI Integration**: OpenAI API
- Primary Use: Business kit generation (logos, pricing models, marketing copy)
- Model: GPT-4o-mini for cost-effective generation
- Response Format: Structured JSON outputs

### Application Structure

**Monorepo Layout**:
- `/client` - React frontend application
- `/server` - Express backend API
- `/shared` - Shared TypeScript types and database schema
- `/script` - Build scripts

**Mobile-First Design**: 
The application is optimized for mobile devices with:
- Maximum width container (max-w-md) for phone-like experience
- Bottom navigation bar with safe area support
- Touch-optimized UI components
- Responsive breakpoints using Tailwind

### Core Features & Architecture

**1. Skills Learning Platform**
- Course catalog with progress tracking
- Module-based learning progression
- User progress persistence via `userProgress` table
- Visual progress indicators and completion tracking

**2. Job/Gig Marketplace**
- Real-time job listings with urgency flags
- Location-based matching (South African context)
- Pricing in South African Rand (stored as cents)
- Job status management (open/taken/completed)

**3. AI Business Incubator**
- Generates complete business starter kits:
  - Logo concepts (initials, color schemes)
  - Pricing models with competitive South African rates
  - Marketing copy for WhatsApp/Facebook
- Culturally relevant content for South African youth market

**4. Real-time Market Intelligence**
- WebSocket server for live updates
- Market pulse tracking (hot skills, local demand, trending job types)
- AI-powered insights and recommendations
- User activity notifications

**5. User Profiles & Gamification**
- Skill level progression system
- Points and rating system
- Earnings tracking
- Avatar generation using DiceBear API

### Data Model

**Core Tables**:
- `users` - User profiles with skills, earnings, ratings
- `jobs` - Gig/job listings with location and pricing
- `courses` - Skills training content
- `userProgress` - Learning progress tracking
- `businessKits` - Generated business starter materials

**Key Design Decisions**:
- Prices stored as integers (cents) to avoid floating-point issues
- UUID primary keys for users, serial IDs for content
- Timestamps for temporal tracking
- JSONB fields for flexible structured data

### API Design

**RESTful Endpoints**:
- `/api/jobs` - Job listing CRUD operations
- `/api/courses` - Course catalog access
- `/api/progress` - User progress tracking
- `/api/ai/generate-kit` - AI business kit generation
- `/api/user/:id` - User profile management

**Real-time Communication**:
- WebSocket endpoint at `/ws`
- Message types: new_job, job_taken, notification, ai_insight, market_update, user_activity

### Build & Deployment

**Development**:
- Client: Vite dev server on port 5000
- Server: tsx watch mode with hot reload
- Concurrent execution of frontend and backend

**Production Build**:
- Client: Vite static build to `dist/public`
- Server: esbuild bundle to `dist/index.cjs`
- Selected dependencies bundled for faster cold starts
- Static file serving from Express in production

**Environment Requirements**:
- `DATABASE_URL` - PostgreSQL connection string (required)
- `AI_INTEGRATIONS_OPENAI_API_KEY` - OpenAI API key
- `AI_INTEGRATIONS_OPENAI_BASE_URL` - OpenAI API endpoint

## External Dependencies

### Third-Party Services

**Database**: 
- Neon Serverless PostgreSQL for scalable database hosting
- Connection pooling via @neondatabase/serverless
- WebSocket support for serverless environments

**AI Provider**:
- OpenAI API (GPT-4o-mini model)
- Used for generating business kits with culturally relevant content
- JSON-structured responses for consistency

**UI Component Library**:
- shadcn/ui components built on Radix UI primitives
- 30+ pre-built accessible components
- Customizable via Tailwind CSS

**Asset Management**:
- DiceBear API for avatar generation
- Local image assets stored in `/attached_assets`
- Google Fonts (Outfit, Plus Jakarta Sans)

### Key NPM Dependencies

**Frontend**:
- @tanstack/react-query - Server state management
- wouter - Lightweight routing
- framer-motion - Animation library
- react-hook-form - Form management
- zod - Runtime type validation

**Backend**:
- drizzle-orm - Type-safe ORM
- express - Web framework
- ws - WebSocket implementation
- openai - OpenAI API client

**Development**:
- vite - Frontend build tool
- tsx - TypeScript execution
- esbuild - Server bundling
- drizzle-kit - Database migrations

### Replit-Specific Integrations

- @replit/vite-plugin-runtime-error-modal - Error overlay
- @replit/vite-plugin-cartographer - Code mapping
- @replit/vite-plugin-dev-banner - Development banner
- Custom meta images plugin for OpenGraph support