# next.app

A modern, dark-themed community blog built with the **Next.js App Router**, **Prisma**, and **MySQL/TiDB Cloud**. next.app gives readers a clean place to discover stories and gives the site admin a focused workspace to publish posts, organize tags, and read messages from the contact form.

**Live demo:** [my-app-nextjs-kappa.vercel.app](https://my-app-nextjs-kappa.vercel.app)

---

## What It Does

- **Community homepage** — A two-column hero, feature strip, latest stories, real community statistics, contact section, and footer. Every post and statistic is loaded from the database.
- **Browse & search stories** — A dedicated `/posts` library supports server-side search across post titles, bodies, and tag names via `GET /posts?q=...`, with loading skeletons and empty/error states.
- **Post detail pages** — Each story has its own page at `/posts/[id]` with full content and metadata.
- **Accounts** — Users sign up and sign in with a phone number and password at `/sing-up` and `/sign-in`. Passwords are hashed with `bcryptjs`, and sessions are stored in an `HttpOnly` JWT cookie.
- **Admin dashboard** — `/dashboard` shows the latest contact messages; `/dashboard/posts` provides forms to create, update, and delete posts and to create or delete tags. Access is restricted to the numeric user ID configured in `ADMIN_USER_ID`.
- **Contact form** — Visitors can send messages from the homepage. Submissions are validated with Zod and stored in the database, appearing in the admin inbox.
- **Thoughtful UI states** — Responsive layouts for desktop, tablet, and mobile, plus loading skeletons, empty states, and retryable error states for data-driven sections.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, Server Components, Server Actions, Turbopack) |
| UI | React 19, custom CSS design system, Tailwind CSS v4, `lucide-react` |
| Database | MySQL / MariaDB compatible (TiDB Cloud Starter in production) |
| ORM | Prisma 7 with `@prisma/adapter-mariadb` |
| Auth | `jose` (HS256 JWT), `bcryptjs` |
| Validation | Zod |
| Client data | TanStack React Query, Axios |
| Deployment | Vercel + TiDB Cloud Starter |

## Architecture

### Server-first rendering
Public pages are React Server Components that read directly from the database through small data helpers in `lib/` (`lib/post.js`, `lib/tag.js`, `lib/community.js`). Mutations run through Server Actions in `app/action/`, and the contact form uses the same server-side validation and persistence path.

### Authentication & authorization
- **Sign up / sign in:** Server Actions validate input with Zod, hash or verify passwords with bcrypt, and issue a 1-hour HS256 JWT in the `session-token` cookie (`httpOnly`, `sameSite: "lax"`, `secure` in production).
- **Route protection:** `proxy.js` verifies the cookie for `/dashboard/:path*` and redirects unauthenticated visitors to `/sign-in`.
- **Admin checks:** `lib/admin.js` verifies that the signed-in user's database ID matches `ADMIN_USER_ID`. The dashboard layout, dashboard pages, admin Server Actions, and admin API routes all enforce this on the server — hiding UI is never the only guard.
- **Public privacy:** Author names on post cards come from an optional profile name; otherwise the app displays a privacy-safe `Member #<id>` label instead of exposing phone numbers.

### Database model
The Prisma schema lives in `prisma/schema.prisma` with migrations in `prisma/migrations/`.

- `User` — account credentials and optional unique phone number
- `Profiles` — optional first/last name linked one-to-one with a user
- `Posts` — title, body, and author relation (ordered newest-first by auto-increment ID; posts do not currently store timestamps)
- `Tags` and `PostTag` — many-to-many post tagging
- `ContactMessage` — validated contact form submissions with creation timestamp

`lib/prisma.js` connects through the MariaDB driver adapter and parses `DB_URL` directly. It supports TLS through URL parameters (for example `?sslaccept=strict`) or `DB_SSL=true`, and defaults to a small 5-connection pool for serverless environments.

### Server Actions and API routes

| Endpoint / Action | Purpose |
| --- | --- |
| `GET /api/auth/session` | Returns whether the current request has an authenticated user |
| `GET /api/users` | Returns the currently authenticated user (401 otherwise) |
| `GET /api/posts/tags` | Lists all tags |
| `GET /api/posts` | Admin-only list of posts owned by the admin account |
| `SignUp` / `SignIn` | Account creation and login Server Actions |
| `submitContactMessage` | Validates and stores a contact message |
| `createPost` / `updatePost` / `deletePost` | Admin-only post management |
| `createTag` / `deleteTag` | Admin-only tag management |

## Getting Started

### Requirements
- Node.js **22+** recommended (Next.js 16 and Prisma 7 require a modern Node.js LTS)
- npm
- A MySQL-compatible database (local MySQL/MariaDB or a hosted service such as TiDB Cloud Starter)

### 1. Install dependencies

```bash
git clone https://github.com/armwnjfront/my-app.git
cd my-app
npm install
```

`npm install` also runs `prisma generate` via the `postinstall` script, because the generated Prisma client is intentionally ignored by Git.

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
DB_URL="mysql://user:password@localhost:3306/next_app"
SECRET="replace-with-a-long-random-secret"
ADMIN_USER_ID=1
NEXT_PUBLIC_NAME="next.app"
```

| Variable | Required | Description |
| --- | --- | --- |
| `DB_URL` | Yes | MySQL/MariaDB connection URL used by both Prisma CLI and the app. URL-encode special characters in credentials. For TLS, add `?sslaccept=strict` (TiDB Cloud) or set `DB_SSL=true`. |
| `SECRET` | Yes | Secret used to sign and verify the `session-token` JWT. Use a long random value and keep it private. |
| `ADMIN_USER_ID` | For admin access | Numeric `User.id` allowed to open `/dashboard` and run admin actions. If omitted or invalid, admin features stay locked and show a setup message. |
| `NEXT_PUBLIC_NAME` | No | Optional display name reserved for branding. |
| `DB_CONNECTION_LIMIT` | No | Database pool size per instance (default `5`). |
| `DB_SSL` | No | Set to `true` to enable TLS when the URL does not include SSL options. |
| `DB_SSL_CA` | No | Optional PEM-encoded CA certificate (use `\n` for line breaks). |
| `DB_SSL_REJECT_UNAUTHORIZED` | No | Set to `false` only for debugging/testing with self-signed certificates. |

`.env` files are gitignored and must never be committed.

### 3. Run migrations and start the app

```bash
npm run db:migrate:deploy
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Create your admin account

1. Sign up at `/sing-up` (note the existing route spelling: `sing-up`).
2. Run `npm run studio` (or query your database) to find the numeric `id` of your new `User` row.
3. Set `ADMIN_USER_ID` in `.env` to that ID and restart the dev server.

> **Fresh database note:** Existing migrations insert a legacy placeholder user (`MIGRATION_PLACEHOLDER_NOT_FOR_LOGIN`, no phone number) for old posts. On a fresh database you can delete that row in Prisma Studio so member counts and IDs reflect only real accounts.

## Deployment

The app is designed for **Vercel** with an external MySQL-compatible database such as **TiDB Cloud Starter** (Vercel does not host MySQL itself).

1. **Create the hosted database** and copy its MySQL connection URL (with TLS enabled, e.g. `mysql://user:password@host:4000/next_app?sslaccept=strict`).
2. **Apply migrations** to the hosted database by running `npm run db:migrate:deploy` with `DB_URL` pointing at it. Use `migrate deploy` in production; never run `migrate dev` or `migrate reset` against production data.
3. **Add Vercel environment variables** for Production and Preview:
   - `DB_URL`
   - `SECRET`
   - `ADMIN_USER_ID`
4. **Deploy.** Importing the repository from Git triggers the default build (`npm run build`, which runs `prisma generate && next build`). Alternatively, deploy from the CLI:

```bash
npx vercel link
npx vercel --prod
```

`.vercelignore` prevents local env files and build output from being uploaded by the CLI. For best latency, choose a Vercel Function region close to your database region (for example `fra1` for an `eu-central-1` TiDB cluster). After a deployment, verify the homepage, `/posts`, sign-in, `/dashboard`, and the contact form.

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Generate the Prisma client and create a production build |
| `npm run start` | Start the production server |
| `npm run studio` | Open Prisma Studio |
| `npm run db:migrate:dev` | Create/apply migrations during development |
| `npm run db:migrate:deploy` | Apply existing migrations (safe for production) |
| `npm run db:reset` | Reset the database — **destructive, deletes data** |

## Project Structure

```text
app/
  (auth)/            Sign-in and sign-up pages
  (main)/            Public layout, homepage, posts, about, contact, footer
  action/            Server Actions (auth, contact, posts, tags)
  api/               Route handlers (session, posts, tags, users)
  dashboard/         Admin-only overview and post/tag management
  globals.css        Shared design tokens, typography, forms, auth, dashboard styles
lib/
  prisma.js          Prisma client with MariaDB adapter + SSL/pool config
  session.js         JWT signing/verification and authenticated user lookup
  admin.js           ADMIN_USER_ID configuration and admin guards
  post.js            Post queries and mutations
  tag.js             Tag queries and mutations
  community.js       Real community statistics
prisma/
  schema.prisma      Database schema
  migrations/        Versioned SQL migrations
proxy.js             Route protection for /dashboard/*
prisma7.config.ts    Prisma 7 CLI configuration
```

## Security Highlights

- Passwords are never stored in plain text; bcrypt hashing is used on sign-up and verification on sign-in.
- Session tokens live in `HttpOnly` cookies and expire after one hour.
- Every admin mutation, admin page, and privileged API route re-checks authorization on the server.
- Input is validated with Zod on both auth/contact flows and content management actions.
- Database credentials and session secrets stay in environment variables and are excluded from Git and CLI uploads.

---

Built with Next.js, Prisma, and Tailwind CSS by **a.j**.
