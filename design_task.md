# VTS (Vertical Transportation System) — Frontend Design & Architecture Prompts (`design_task.md`)

> **Brand:** Vertical Transportation System (VTS) — *"Moving People • Connecting Spaces"* | *"Your Safety My Responsibility"*  
> **Partner Brands:** Kasper Elevator Co., Ltd. (German Heritage since 1945), Weite Elevator, Kohler, Cummins, Perkins, Ricardo  
> **Target Stack:** Next.js (App Router, `16.5.0` / latest stable), TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Three.js (`@react-three/fiber` + `@react-three/drei`), Motion (`motion/react`), Supabase (PostgreSQL + Storage + SSR)  
> **Hosting Target:** Vercel (Free Tier) + Supabase (Free Tier)

---

## 1. Design System & Visual Direction

### Color Palette (Extracted from `Assets/logo.jpeg` & `Assets/cover.jpeg`)
- **Primary Deep Navy:** `#07162E` / `#0A1E3F` (Backgrounds, Headers, Industrial Authority)
- **Royal Steel Blue:** `#133A6B` / `#1D4ED8` (Accents, Interactive Hover, Technical Highlights)
- **Metallic Gold:** `#D4AF37` / `#C59B27` (Luxury Elevator Trim, CTAs, Badges, Dividers)
- **Architectural Light:** `#F8FAFC` / `#F1F5F9` (Clean Technical Spec Sections)
- **Surface Dark Glass:** `rgba(10, 30, 63, 0.72)` with `backdrop-blur-xl` and `1px solid rgba(212, 175, 55, 0.25)`

### Typography & Aesthetic
- **Headings:** `Space Grotesk` or `Plus Jakarta Sans` (Bold, architectural, geometric)
- **Body & Specs:** `Inter` + `JetBrains Mono` (for load capacities `2000kg`, speeds `7m/s`, shaft dimensions `CW×CD`, and model codes `KA-PGL`, `KA-MRL`, `KA-VGL`)
- **Design Language:** Industrial Luxury + Precision German Engineering. Smooth vertical scroll choreography (mimicking elevator motion), metallic reflections, blueprint/CAD grid overlays, and high-contrast readability.

---

## 2. Multi-Page App Router & SEO Architecture

Every route must implement Next.js App Router `generateMetadata` / `metadata`, OpenGraph tags, semantic HTML (`<main>`, `<section>`, `<article>`), `next/image` optimization, `sitemap.ts`, `robots.ts`, and JSON-LD (`Organization`, `Product`, `LocalBusiness` schema).

| Route | Purpose | Key Assets Used |
| :--- | :--- | :--- |
| `/` | **Home:** Video/3D Hero, Partner Strip, Product Bento, 80-Yr Heritage Timeline, 3D Shaft/Cabin Preview, Services, Global Projects, 24/7 CTA | `logo.jpeg`, `cover.jpeg`, `vidoe1.mp4`, `vidoe2.mp4`, `image1.jpeg`–`image10.jpeg` |
| `/about` | **About VTS:** History since 2008, 7 Principles, Core Values, Management & Technical Directory (Rezwan Sarder & team), Dhaka & Branch Offices | `logo.jpeg`, `cover.jpeg`, `vidoe3.mp4` |
| `/products` | **Products Catalog:** Filterable grid for Elevators, Escalators, Moving Walks, Generators & ARD | `image1.jpeg`–`image34.jpeg`, `image01.jpeg`–`image131.jpeg` |
| `/products/[slug]` | **Product Detail:** Specs table, COP/LOP Man-Machine Interface gallery, Shaft Layout Drawings (`CW×CD`, `SW×SD`, `OH`, `PD`), Quote CTA | Specific catalog spreads from `Assets/` |
| `/services` | **Services:** Installation, Modernization, Maintenance (3 Tiers), Repair, 24/7 Emergency Support, Generator & ARD Servicing | `vidoe2.mp4`, `vidoe3.mp4`, selected technical images |
| `/projects` | **Projects:** Global (Frankfurt Airport, Heidelberg Hospital, Seoul Metro, UAE) & Bangladesh installations | Project visuals & catalog spreads |
| `/gallery` | **Media & Catalog Showcase:** Filterable high-res photo gallery + interactive video showcase | All `Assets/image*.jpeg` & `Assets/videos/*.mp4` |
| `/contact` | **Contact & Quote:** Get a Quote / Free Condition Report + 24/7 Emergency Service Form (Supabase), Office Locations Map | `logo.jpeg`, office & hotline info |

---

## 3. Master Frontend Design Prompts (Step-by-Step)

### Prompt 1 — Project Setup, Design Tokens & SEO Foundation
> Initialize a Next.js App Router project with TypeScript and Tailwind CSS. Configure `next.config.ts` for optimized images and video assets. Copy all files from `Assets/` into `public/assets/` cleanly. Set up global CSS variables and Tailwind theme tokens for VTS (`#07162E` Navy, `#D4AF37` Metallic Gold, `#133A6B` Steel Blue) along with `Plus Jakarta Sans`, `Inter`, and `JetBrains Mono` fonts. Implement root `layout.tsx` with full SEO metadata, OpenGraph defaults, JSON-LD `Organization` + `LocalBusiness` schema for Vertical Transportation System (Dhaka, Bangladesh), `sitemap.ts`, and `robots.ts`. Build a responsive, glassmorphic Navbar (with VTS logo, mega-menu for Products/Services, and a pulsing "24/7 Emergency" hotline button `+8801766616255`) and a structured corporate Footer.

### Prompt 2 — Three.js + GSAP Hero & Motion System (Home Page)
> Design the Home page (`/`) with an award-winning industrial-luxury layout:
> 1. **Hero Section:** Full-viewport split/layered hero featuring `vidoe1.mp4` (muted autoplay loop with dark navy gradient overlay) and an interactive **Three.js (`@react-three/fiber`)** 3D wireframe/metallic elevator shaft & moving glass cabin that responds subtly to mouse parallax and scroll progress. Display the headline *"Moving People • Connecting Spaces"*, subheadline highlighting VTS as the Authorized Distributor of German-heritage **Kasper Elevator**, and dual CTAs (*Explore Elevators*, *Request Free Quote*).
> 2. **GSAP Vertical Elevator Indicator:** A sleek right-edge floor-indicator progress bar (`G → L1 → L2 → ... → TOP`) powered by **GSAP ScrollTrigger** that tracks the user's scroll through sections like an elevator travel indicator.
> 3. **Partner Trust Marquee:** Infinite smooth marquee showcasing partner brands: **Kasper Elevator**, **Weite Elevator**, **Kohler**, **Cummins**, **Perkins**, and **Ricardo**.
> 4. **Product Categories Bento Grid:** Interactive cards for Passenger (`KA-PGL` / `KA-MRL`), Panorama (`KA-VGL`), Hospital Bed (`KA-BGL`), Cargo (`KA-FG`), Car Lift (`KA-CG`), Villa Lift (`KA-VIG`), Escalators (`KA-ESM` / `KEP`), Moving Walks (`ESRM`), and Power Generators & ARD.
> 5. **80-Year Heritage & 118m Test Tower Section:** GSAP-animated horizontal/vertical milestone timeline (1945 Germany → 2004 Sino-German JV → 2008 VTS Bangladesh → 2017 7m/s 118m Test Tower → 2025 Global Exports) paired with `vidoe2.mp4`.

### Prompt 3 — Products Catalog & Technical Detail Pages (`/products` & `/products/[slug]`)
> Create the `/products` page and dynamic `/products/[slug]` pages:
> - **Catalog Page:** Category tabs + search/filter (by Load `400kg–8000kg`, Speed `0.5m/s–7m/s`, Machine Room vs MRL) with smooth **Motion (`motion/react`)** layout transitions.
> - **Detail Page:**
>   - High-res lightbox viewer for the product's catalog images (`Assets/image*.jpeg`).
>   - **Technical Specification Matrix** (`JetBrains Mono`) showing Rated Load, Rated Speed, Car Dimension (`CW×CD`), Door Opening (`DW×DH`), Overhead (`OH`), Shaft Dimension (`SW×SD`), and Pit Depth (`PD`).
>   - **Man-Machine Interface (COP/LOP) Showcase:** Dedicated visual section displaying button panels (`KA-HCP411`, `KA-HCP10`, `LOP-W01`, etc.) and multimedia displays.
>   - **Layout Drawing Viewer:** Zoomable shaft vertical & plan drawings with a "Download Spec / Request Site Survey" CTA.

### Prompt 4 — About, Services, Projects & Media Gallery Pages
> Build the remaining multi-page routes with consistent GSAP reveal animations and clean SEO markup:
> - **`/about`:** VTS journey since 2008, *7 Principles Customer Focus*, 5 Core Values (*Genuine, Innovative, High Quality, Exceptional, Integrity*), Management Directory (Founder & CEO Rezwan Sarder, Senior Executives, Technical & Marketing team counts), and Office locations (Mohammadpur Head Office, Khilgaon Registered Office, Gopalganj, Khulna, Rajshahi branches).
> - **`/services`:** 4-pillar service showcase (Installation, Modernization, 3-Tier Maintenance Packages, Repair) + **Power Sector & ARD** (Diesel/Portable Generators, ATS, Auto Rescue Device, spare parts inventory, and engineering tools). Include `vidoe3.mp4` showcase.
> - **`/projects`:** Interactive filterable showcase (All / Global / Bangladesh / Commercial / Hospital / Metro) highlighting Frankfurt Airport (51 units), Heidelberg University Hospital (100+ units), Seoul Metro (1000+ escalators), Abu Dhabi High-Speed Lifts, and Dhaka High-End Residential projects.
> - **`/gallery`:** Masonry/Bento media gallery implementing all remaining `Assets/image*.jpeg` and all 3 videos (`vidoe1.mp4`, `vidoe2.mp4`, `vidoe3.mp4`) with category filters and modal lightbox.

### Prompt 5 — Contact, Quote Request & Supabase Integration (`/contact` + Backend)
> Connect the frontend to **Supabase**:
> - Create Supabase tables: `quote_requests`, `service_tickets` (for 24/7 emergency & maintenance requests), and `products` (optional CMS-driven catalog).
> - Build `/contact` with two clean tabbed forms: **1. Request a Product Quote / Free Condition Report** and **2. 24/7 Maintenance & Emergency Service**.
> - Include client & server validation, loading/success states with Motion feedback, and branch office cards with click-to-call (`01766616255`) and email (`elevator.vts2026@gmail.com`).

---

## 4. Implementation Order Checklist
- [ ] **Step 1:** Initialize Next.js App Router + Tailwind + GSAP + Three.js + Motion + Supabase client
- [ ] **Step 2:** Migrate & organize `Assets/` into `public/assets/` and configure SEO (`metadata`, `sitemap.ts`, `robots.ts`)
- [ ] **Step 3:** Build Shared Layout (Glassmorphic Navbar, Elevator Scroll Indicator, Footer)
- [ ] **Step 4:** Build Home Page (`/`) with Three.js 3D Elevator + GSAP ScrollTrigger + Video Hero
- [ ] **Step 5:** Build Products (`/products`, `/products/[slug]`) with Technical Specs & Shaft Drawings
- [ ] **Step 6:** Build About (`/about`), Services (`/services`), Projects (`/projects`), and Gallery (`/gallery`)
- [ ] **Step 7:** Connect Supabase Forms on `/contact` & verify responsive performance + Lighthouse SEO
