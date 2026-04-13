# SaaSFlow - Full-Stack SaaS Dashboard

A modern, full-stack SaaS dashboard built with Next.js, Prisma, and Tailwind CSS. Features real-time analytics, user management, project tracking, customer management, and a responsive design that works on all devices.

## Features

- **Dashboard Overview** - Revenue stats, user metrics, and recent activity at a glance
- **User Management** - Full CRUD operations with role-based access (Admin, Manager, User)
- **Project Tracking** - Create and manage projects with status and priority indicators
- **Customer Management** - Track customers, subscription plans, and spending
- **Analytics** - Interactive charts for revenue, expenses, user growth, and plan distribution
- **Settings** - Profile management, notification preferences, and account controls
- **REST API** - Full API endpoints for Users, Projects, and Customers
- **Responsive Design** - Mobile-first with collapsible sidebar navigation

## Tech Stack

- **Frontend:** Next.js 16 (App Router), React 19, Tailwind CSS 4
- **Backend:** Next.js API Routes, Prisma ORM
- **Database:** SQLite (easily switchable to PostgreSQL)
- **Charts:** Recharts
- **Icons:** Lucide React
- **Language:** TypeScript

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/saif-ullah-k/saas-dashboard.git
cd saas-dashboard

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Set up the database
npx prisma migrate dev

# Seed with sample data
npm run seed

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users |
| POST | `/api/users` | Create a new user |
| GET | `/api/projects` | Get all projects |
| POST | `/api/projects` | Create a new project |
| GET | `/api/customers` | Get all customers |
| POST | `/api/customers` | Create a new customer |

## Project Structure

```
src/
├── app/
│   ├── api/           # REST API routes
│   ├── dashboard/     # Dashboard pages
│   │   ├── analytics/
│   │   ├── customers/
│   │   ├── projects/
│   │   ├── settings/
│   │   └── users/
│   └── page.tsx       # Landing page
├── components/        # Reusable UI components
└── lib/               # Database client & utilities
```

## License

MIT
