# AppShelf Cursor MVP

AppShelf is a private personal app launcher plus deployment layer for builders shipping many small web apps.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS
- Supabase Auth + Postgres + Storage
- GitHub API integration (MVP scaffold)
- Vercel deployment API integration (MVP scaffold)

## MVP Features in this implementation

- Email/password auth (sign in, sign up, reset request)
- Protected dashboard with app cards
- Manual URL app creation
- App detail page with deployment history
- Add to Home Screen instructions + QR code
- API scaffolding for:
  - GitHub repo listing (`/api/github/repos`)
  - Deployment trigger (`/api/deployments`)
  - AI app spec generation (`/api/ai/spec`)
- Supabase SQL migration with RLS policies

## Setup

1. Copy env file:

```bash
cp .env.example .env.local
```

2. Fill required Supabase vars in `.env.local`.
3. Run the SQL in `supabase/migrations/0001_appshelf_init.sql` against your Supabase project.
4. Start development server:

```bash
npm run dev
```

## Privacy note

In MVP, dashboard metadata is private via auth + RLS. Deployed app URLs may still be reachable by direct link unless you add an auth proxy layer.
