# Lexicon

Daily tech reader for CS students. `PRD.md` is the spec; its Amendments section wins. Design: `design/STYLE.md`. Progress: `TASKS.md`.

## Stack
Next.js (App Router), TypeScript, Tailwind CSS. Supabase Postgres, server-only, through Drizzle ORM. Own username/password auth (not Supabase Auth). Hand-written service worker, web-push. Vercel Hobby. Vitest.

## Conventions
- Simplest option wins when unspecified; record it in `DECISIONS.md`.
- No out-of-scope features (social, comments, leaderboards, payments, AI chat, admin dashboard).
- Database: transaction pooler (port 6543), `prepare: false`. RLS on every table, no public policies.
- Streak, freeze, recall and reminder logic is server-side and unit tested.
- Secrets live in `.env.local` only. Never print or commit them. Commit `.env.example`.
- Writing voice (articles, hooks, app copy): plain, warm, specific, like a senior student explaining. No em dashes. No filler such as "delve", "in today's world", "let's dive in". Vary sentence length. The validator rejects em dashes.
- Content: one file per article, `content/<track>/<slug>.md`. Original writing, sources linked, `checked: true` only after the checking pass.

## Commands
- `python scripts/topics.py` regenerate the topic list
- `node scripts/build-content.mjs` validate articles
- `node scripts/test-streak.cjs` streak rule tests
- `npm run dev` / `build` / `start`, `npm run typecheck`, `npm test`, `npm run db:setup`, `npm run check:api` (app running)

## Design
Defined in `design/STYLE.md`. Topics: see content/topics.json.

## Working rule
One phase at a time. After each: typecheck, tests, commit, update `TASKS.md`, say what to click to verify, then wait for go-ahead.
