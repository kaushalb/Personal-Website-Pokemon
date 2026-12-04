# AGENTS.md

## Project Overview
- **Purpose:** Personal developer/designer portfolio showcasing projects, writing, and resume.
- **Stack:** Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS 4
- **Package Manager:** `npm` — always use `npm`, never `pnpm` or `yarn` (the lockfile is `package-lock.json`)
- **Deployment:** [e.g., Auto-deploys to Vercel on push to `main`]

## Project Layout
- Important rule is if a component, class, function or method is unused then it must be deleted from the codebase. We must always prioritize reducing tech debt. 
- Do not add a new dependency unless the existing stack cannot solve the problem.

## Commands
- **Dev server:** `npm run dev`
- **Typecheck (whole project):** `npx tsc --noEmit` (do not pass a file path; that makes `tsc` ignore `tsconfig.json`)
- **Lint (single file):** `npx eslint --fix <path/to/file>`
- **Lint (whole project):** `npm run lint`
- **Full build check:** `npm run build` (run before finishing major layout or routing changes)
- **Spotify refresh token (one-time setup):** `npm run spotify:auth` — needs `SPOTIFY_CLIENT_ID` and `SPOTIFY_CLIENT_SECRET` in `.env.local`, and `http://127.0.0.1:8888/callback` registered as a redirect URI in the Spotify app. Prints the `SPOTIFY_REFRESH_TOKEN` line to add to `.env.local`. Interactive (browser login), so the user runs it, not an agent.

## Architecture & Content
- `src/app/` — Route pages and layouts.
- `src/components/` — Reusable UI primitives (`ui/`) and site chrome (`layout/`). Reuse existing components before creating new ones.
- `src/features/` — Components for one area of the site (about, contact, intro, resume).
- `src/constants/` — Site content and config: about me, contact details, resume, navigation.
- `src/types/` — Shared TypeScript types for the constants and features.
- `src/lib/`, `src/hooks/` — Shared helpers and React hooks.
- `src/styles/` — Theme tokens and animations, imported by `src/app/globals.css`.
- `public/` — Static assets, including `resume.pdf` (use WebP/AVIF for images; keep under 500KB).

## Design System & Styling
- **Typography:** Use font weight and size for hierarchy, not color.

## Content & Copywriting Rules
- **Tone:** [e.g., Direct, technical, first-person, active voice—avoid buzzwords].
- **Accuracy:** Never invent project metrics, dates, client names, or testimonials. If copy is missing, insert a `[TODO: add metric]` placeholder.
- **SEO & Accessibility:** Every page needs unique metadata; every image requires descriptive `alt` text; maintain semantic HTML headings (`h1` -> `h2` -> `h3`).

## Boundaries (Never Do)
- Never install new third-party dependencies without asking first.
- Never modify or commit `.env` files or expose API keys (e.g., analytics or contact form tokens).
- Never alter historical dates, job titles, or factual claims in `src/constants/` unless explicitly instructed.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
