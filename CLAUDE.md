# GrubScout

Mobile-first food truck locator platform.

## Stack
- Next.js 15 (App Router), TypeScript strict
- Tailwind CSS v4
- Supabase (Postgres, Auth, Realtime, Storage)
- Deployed on Vercel

## Commands
- `npm run dev` — local dev server
- `npm run build` — production build
- `npm run lint` — ESLint
- `npm run type-check` — TypeScript check
- `npx supabase start` — local Supabase
- `npx supabase db reset` — reset local DB with migrations

## Conventions
- File naming: kebab-case (e.g., `truck-card.tsx`)
- Components: PascalCase exports
- Server Components by default; add "use client" only when needed
- Tailwind only — no inline styles, no CSS modules
- Prefer Server Actions for mutations over API routes
- Use `@/` path alias for imports from `src/`
- Types in `src/lib/types.ts` (shared) or colocated `types.ts`
- Supabase client: `src/lib/supabase/client.ts` (browser), `src/lib/supabase/server.ts` (server)

## Project Structure
- `src/app/(consumer)/` — consumer-facing pages
- `src/app/(business)/` — truck owner dashboard
- `src/app/(auth)/` — login/signup
- `src/components/ui/` — design system primitives
- `src/components/` — feature components
- `src/lib/` — utilities, types, Supabase clients
- `supabase/migrations/` — database migrations
