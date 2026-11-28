# Story Zenic Website

Portfolio website for **Story Zenic** — video editing and motion design for creators and brands.

## Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **Motion:** Framer Motion
- **CMS:** Sanity Studio (`/studio`) + Sanity Content Lake
- **Hosting:** Vercel Preview deployments

## Routes

- `/` — Home (Light Cut hero, ordered featured work, services overview, process summary)
- `/portfolio` — Selected work index with category filtering
- `/portfolio/[slug]` — Reusable project detail with poster-first on-demand video playback
- `/services` — Video editing, motion graphics and thumbnails
- `/process` — From brief to final cut
- `/contact` — Project inquiry form (demo validation mode during review)
- `/studio` — Embedded Sanity Studio for authenticated editors

## Local Setup

1. Install dependencies:
   ```bash
   pnpm install --frozen-lockfile
   ```
2. Copy `.env.example` to `.env.local` and configure the environment variables below.
3. Start development server:
   ```bash
   pnpm dev
   ```
4. Verify lint, types, and production build:
   ```bash
   pnpm lint && pnpm typecheck && pnpm build
   ```

## Environment Variables

| Name | Scope | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Client & Server | Sanity project identifier |
| `NEXT_PUBLIC_SANITY_DATASET` | Client & Server | Sanity dataset name (`review` for review builds) |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Client & Server | Sanity API date version (e.g. `2026-11-01`) |
| `SANITY_API_READ_TOKEN` | Server only (Secret) | Least-privilege Sanity Viewer token for private dataset reads |
| `CONTACT_FORM_MODE` | Server | Set to `demo` during review (no email sent, no data persisted) |

See [docs/IMPLEMENTATION_OUTLINE.md](docs/IMPLEMENTATION_OUTLINE.md) for the public architecture summary.
