# Story Zenic Website — Public Implementation Outline

This document summarizes the public-safe architecture and delivery plan for the Story Zenic portfolio website.

## 1. Routes

| Route | Purpose |
| --- | --- |
| `/` | Home — interactive hero showcase, selected work preview, services overview, and primary CTAs |
| `/portfolio` | Portfolio index — filterable grid of published projects |
| `/portfolio/[slug]` | Project detail — reusable case-study layout with on-demand video playback, deliverables, and outcomes |
| `/services` | Services — video editing, motion graphics, and thumbnail design with links to related work |
| `/process` | Process — step-by-step production workflow from brief to final delivery |
| `/contact` | Contact — project inquiry form (demo mode during review, live inbox delivery at launch) |
| `/studio/[[...tool]]` | Embedded Sanity Studio for authenticated editors |

## 2. Core Architecture

- **Frontend:** Next.js App Router, React, TypeScript, Tailwind CSS (mobile-first dark graphite palette with brand yellow accents).
- **Motion:** Framer Motion with GPU-composited transforms, desktop pointer response, mobile tap-to-switch, keyboard navigation, and full `prefers-reduced-motion` support.
- **Media:** Responsive image delivery via `next/image` and Sanity image CDN; videos load and play strictly on user request (poster-first).
- **CMS & Runtime Refresh:** Sanity Content Lake (`project` and `siteSettings` schemas) with `next-sanity` Live Content API and on-demand tag revalidation (`revalidateTag`) so newly published, edited, reordered, or unpublished projects update without a code redeploy.

## 3. Delivery Phases

1. **Pass 1 — Planning & Repository Setup:** Initialize public repository, finalize design/motion/CMS/release specification, and audit asset & service readiness.
2. **Pass 2 — Implementation & Review Deployment:** Scaffold Next.js + Sanity application on a feature branch, run visual/keyboard/reduced-motion/CMS QA, and deploy a review URL on Vercel.
3. **Production Cutover (Post-Review):** Finalize live contact inbox delivery, production dataset, and domain/hosting cutover.
