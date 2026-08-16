# Ibtekar Training & Development Center — Web Platform

Phase 2: real Next.js project with a database-backed admin dashboard
(individual staff logins, registrations management, course content
management). Phase 1's single-file HTML prototype lives separately —
this project is the production track.

## Stack

- **Next.js 14** (App Router) + TypeScript + Tailwind CSS
- **Prisma** ORM — SQLite for local dev, swap to Postgres for production
- **NextAuth (Auth.js)** — credentials login, individual staff accounts, JWT sessions
- **Zod** — request validation on all API routes

## Getting started

```bash
npm install
cp .env.example .env
# edit .env: generate a real NEXTAUTH_SECRET with `openssl rand -base64 32`

npx prisma db push      # creates the SQLite database + tables
npm run db:seed         # creates the default admin account + loads the 9 courses

npm run dev             # http://localhost:3000
```

Default login (**change immediately after first sign-in**):

- Email: `admin@ibtekar.local`
- Password: `ChangeMe123!`

Public site: `/` · Staff login: `/login` · Dashboard: `/admin`

## What's here

- `/admin` — overview, registrations (status pipeline: New → Contacted →
  Enrolled/Declined), course CRUD, staff account management (admin role only)
- `/api/registrations` — public POST endpoint the site's registration form
  submits to; `/api/registrations/[id]` PATCH is staff-only
- `/api/courses` — staff-only CRUD for the catalogue
- `/api/staff` — admin-only staff account management
- `middleware.ts` — blocks all `/admin/*` routes for anyone without a session

## Known gaps vs. the Phase 1 prototype

The public homepage here (`src/app/page.tsx`) is intentionally minimal — it
proves the database wiring works, but does **not** yet carry over the full
bilingual/RTL design, terminal hero, track tabs, or course detail modals
from the Phase 1 prototype. Porting that design into real React components
(and pointing its registration form at `/api/registrations` instead of the
prototype's Airtable-via-Claude-API workaround) is the next piece of work.

## Deploying

1. Provision a Postgres database (Supabase, Neon, RDS, etc.)
2. In `prisma/schema.prisma`, change `provider = "sqlite"` to `provider = "postgresql"`
3. Set `DATABASE_URL` to the Postgres connection string in your host's env vars
4. Set `NEXTAUTH_SECRET` (a real random value) and `NEXTAUTH_URL` (your production URL)
5. Run `npx prisma db push` (or `prisma migrate deploy` once you adopt migrations) against production, then `npm run db:seed` once
6. Deploy (Vercel is the path of least resistance for Next.js)

## Adding staff accounts later

Once signed in as an admin, go to **Staff Accounts** in the sidebar — no
CLI needed. The seed script only creates the first admin account.
