YouthFlow AI

Empowering South African Youth to Learn, Build and Earn.

YouthFlow AI is a full-stack application concept designed to help young South Africans develop practical skills, discover local gig opportunities and explore entrepreneurship.

The platform combines digital skills development, AI-assisted business tools and opportunity discovery in one application.

Project Overview

YouthFlow AI aims to address the gap between learning practical skills and turning those skills into income-generating opportunities.

It provides an environment where users can explore learning pathways, monitor progress, discover gigs and generate business starter kits.

Key Features

1. Skill Hub

- Browse learning courses.
- Explore recommended learning pathways.
- View course progress.
- Track current learning modules.
- Explore micro-certification categories.

2. AI Business Incubator

- Enter a business name and category.
- Generate business branding concepts.
- Generate suggested service pricing.
- Create marketing content for platforms such as WhatsApp and Facebook.
- Save generated business kits to the database when a user ID is provided.

3. Local Gig Opportunities

- Browse available gigs.
- Search opportunities by title and category.
- View gig locations, descriptions and displayed prices.
- Identify urgent opportunities.

4. AI-Powered Recommendations

- Generate skill-based recommendations.
- Explore possible income-generating activities.
- Receive contextual business and career suggestions.

5. Real-Time Communication

- WebSocket connection for real-time updates.
- New gig notifications.
- Market insight updates.
- Notification messaging.

6. User Profiles

- Display skill levels.
- Track points and earnings.
- Store user information.
- Monitor learning progress.

Technology Stack

Technology| Purpose
React 19| Frontend interface
TypeScript| Type-safe development
Vite| Frontend development and build tooling
Node.js| JavaScript runtime
Express.js| Backend API
PostgreSQL| Relational database
Neon| Serverless PostgreSQL connectivity
Drizzle ORM| Database queries and schema management
OpenAI API| AI-powered business and career features
WebSockets| Real-time communication
Tailwind CSS| Styling
Framer Motion| Animations
TanStack Query| Server-state management
Zod| Data validation

Project Structure

Youthconnect/
│
├── client/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── hooks/
│       ├── lib/
│       ├── pages/
│       │   ├── Home.tsx
│       │   ├── Learn.tsx
│       │   ├── Incubator.tsx
│       │   ├── Jobs.tsx
│       │   └── Profile.tsx
│       ├── App.tsx
│       └── main.tsx
│
├── server/
│   ├── ai.ts
│   ├── db.ts
│   ├── index.ts
│   ├── routes.ts
│   ├── storage.ts
│   ├── static.ts
│   └── websocket.ts
│
├── shared/
│   └── schema.ts
│
├── script/
│   └── build.ts
│
├── package.json
├── tsconfig.json
├── vite.config.ts
└── drizzle.config.ts

Getting Started

Requirements

- Node.js
- npm
- Git
- PostgreSQL database
- OpenAI-compatible API credentials for AI functionality

1. Clone the repository

git clone https://github.com/april07-pi/Youthconnect.git

2. Enter the project directory

cd Youthconnect

3. Install dependencies

npm install

4. Configure environment variables

Create a ".env" file in the project root.

The application requires a PostgreSQL connection string and AI integration credentials.

DATABASE_URL=your_postgresql_connection_string
AI_INTEGRATIONS_OPENAI_API_KEY=your_api_key
AI_INTEGRATIONS_OPENAI_BASE_URL=your_api_base_url

Use credentials supplied by your database and AI provider. Keep ".env" private and never commit API keys.

5. Prepare the database

The project uses Drizzle ORM with PostgreSQL.

Run:

npm run db:push

6. Start the development server

npm run dev

The development server defaults to port 5000.

7. Build the application

npm run build

8. Start the production server

npm start

Backend API Overview

Method| Endpoint| Purpose
GET| "/api/jobs"| Retrieve available gigs
GET| "/api/jobs/:id"| Retrieve a specific gig
POST| "/api/jobs"| Create a gig
GET| "/api/courses"| Retrieve courses
GET| "/api/courses/:id"| Retrieve a specific course
GET| "/api/progress/:userId"| Retrieve learning progress
POST| "/api/progress"| Create or update progress
GET| "/api/business-kits/:userId"| Retrieve business kits
POST| "/api/business-kits"| Generate and save business kits
POST| "/api/ai/recommendation"| Generate recommendations
GET| "/api/ai/market-analysis"| Generate market analysis
GET| "/api/ws/status"| Check WebSocket status
POST| "/api/notifications/send"| Send notifications

Database Design

The Drizzle schema defines tables for:

- Users
- Jobs and gigs
- Courses
- User learning progress
- Business starter kits

The application uses PostgreSQL for persistent data storage.

Current Development Status

This repository contains an evolving application implementation.

Some interface elements use demonstration data, and the real-time service generates simulated market insights. Authentication and production-grade user management still require further development.

The project should therefore be treated as a development-stage application rather than a verified production-ready service.

Future Improvements

- Implement secure user registration and authentication.
- Add role-based access control.
- Improve database relationships and constraints.
- Add automated tests for API endpoints.
- Improve real-time market data accuracy.
- Add more learning resources.
- Improve accessibility and mobile responsiveness.
- Add production-ready error handling and monitoring.

Developer

Nokwazi Nobuhle Xaba

Student developer | Aspiring Full-Stack Developer

GitHub: https://github.com/april07-pi

Repository

https://github.com/april07-pi/Youthconnect

---

YouthFlow AI — Learn Skills. Build Businesses. Discover Opportunities.
