# Project Engineering & Design Rules (`rules.md`)

> Mandatory coding, architecture, SEO, animation, and security rules for the **VTS (Vertical Transportation System)** Next.js + Supabase project.

---

## 1. Framework & Routing Rules (Next.js App Router)
1. **App Router Only:** Use `src/app/` directory with Server Components by default. Add `"use client"` ONLY on leaf components that require browser APIs, hooks, GSAP, Three.js, Motion, or form state.
2. **TypeScript Strict Mode:** Keep `"strict": true` in `tsconfig.json`. Zero `any` types; define explicit interfaces in `src/types/`.
3. **Clean Multi-Page Structure:** Every major section (`/`, `/about`, `/products`, `/products/[slug]`, `/services`, `/projects`, `/gallery`, `/contact`) must be a dedicated route with its own `metadata` or `generateMetadata`.

## 2. SEO & Accessibility Rules
1. **Metadata on Every Page:** Every `page.tsx` must export `metadata` (title, description, keywords, `openGraph`, `alternates.canonical`).
2. **Structured Data (JSON-LD):** Include `Organization` + `LocalBusiness` schema in root layout, and `Product` schema on `/products/[slug]`.
3. **Crawlability:** Provide `src/app/sitemap.ts` and `src/app/robots.ts`.
4. **Semantic HTML:** One `<h1>` per page, logical `<h2>`–`<h3>` hierarchy, meaningful `alt` text on every `<Image />`, and accessible labels (`aria-label`) on icon buttons.

## 3. Assets & Media Rules
1. **Asset Location:** All images and videos from `Assets/` must live under `public/assets/` (`public/assets/images/`, `public/assets/videos/`, `public/assets/brand/`).
2. **Image Optimization:** Always use `next/image` with explicit `width`/`height` or `fill` + `sizes` to prevent CLS (Cumulative Layout Shift).
3. **Video Performance:** Videos (`vidoe1.mp4`, `vidoe2.mp4`, `vidoe3.mp4`) must use `muted`, `playsInline`, `preload="metadata"`, and `poster` fallback so initial page load stays fast.

## 4. Animation & 3D Rules (GSAP, Three.js, Motion)
1. **GSAP Cleanup:** Always wrap GSAP + `ScrollTrigger` code inside `useGSAP()` (from `@gsap/react`) or `gsap.context()` with proper cleanup on unmount. Never leave orphan ScrollTriggers across route changes.
2. **Three.js / R3F Isolation:** Lazy-load 3D Canvas components with `next/dynamic(..., { ssr: false })` and wrap in a `<Suspense>` fallback so 3D never blocks SSR or causes hydration errors.
3. **Motion (`motion/react`):** Animate only GPU-composited properties (`transform`, `opacity`, `clip-path`). Respect `prefers-reduced-motion`.

## 5. Supabase & Security Rules
1. **Environment Variables:** Store `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local` (never commit `.env.local`).
2. **SSR & Client Separation:** Use `@supabase/ssr` with separate `src/lib/supabase/client.ts` (browser) and `src/lib/supabase/server.ts` (Server Components / Server Actions).
3. **Row Level Security (RLS):** Enable RLS on ALL Supabase tables (`quote_requests`, `service_tickets`, `products`, `projects`). Allow public `INSERT` only on lead/ticket tables and `SELECT` only on public catalog/project tables.
4. **Validation:** Validate all form inputs on both client and server (using `zod`) before inserting into Supabase.

## 6. UI & Code Quality Rules
1. **No Hardcoded Magic Data in Components:** Keep all product specs, team directory, office branches, and project lists in structured TypeScript modules under `src/data/` (or fetched from Supabase).
2. **Responsive First:** Test every page at `375px` (mobile), `768px` (tablet), and `1280px+` (desktop).
3. **No Unused Code:** Run `npm run lint` and `npm run build` with zero errors before considering any milestone done.
