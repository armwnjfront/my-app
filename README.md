# next.app

A small Next.js App Router community/blog app with public posts, a contact form, phone + password authentication, and an admin-only dashboard for managing posts, tags, and contact messages.

## Requirements

- Node.js 20+
- MySQL database

## Environment

Create a `.env` file in the project root:

```env
DB_URL="mysql://user:password@localhost:3306/database"
SECRET="a-long-random-secret"
ADMIN_USER_ID=1
NEXT_PUBLIC_NAME="next.app"
```

- `DB_URL` is the single database connection source used by both Prisma CLI and the app.
- `SECRET` signs the `session-token` JWT.
- `ADMIN_USER_ID` is the numeric ID of the account allowed to access `/dashboard` and admin server actions. If it is missing or invalid, the dashboard shows an admin setup message and admin-only actions are rejected.

## Setup

```bash
npm install
npx prisma migrate deploy
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The first account that should become admin can sign up at `/sing-up`; use its numeric `User.id` as `ADMIN_USER_ID`, then restart the app.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — start the production server
- `npm run studio` — open Prisma Studio
- `npm run db:migrate:dev` — create/apply development migrations
- `npm run db:reset` — reset the database

## Admin inbox

Homepage contact messages are validated and saved server-side. The latest 50 messages appear in **Dashboard → Overview**. Only the configured admin account can access the dashboard, list dashboard posts via `/api/posts`, or run post/tag mutation actions.
