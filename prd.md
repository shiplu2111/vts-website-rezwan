# Product Requirements Document (`prd.md`)

**Project Name:** Vertical Transportation System (VTS) Corporate & Catalog Platform  
**Company:** Vertical Transportation System (Est. 2008, Dhaka, Bangladesh)  
**Authorized Partner:** Kasper Elevator Co., Ltd. (German Heritage since 1945) & Power Partners (Kohler, Cummins, Perkins, Ricardo, Weite Elevator)  
**Target Tech:** Next.js (`16.5.0` / App Router), TypeScript, Tailwind CSS, GSAP, Three.js, Motion, Supabase

---

## 1. Executive Summary & Goals
VTS needs a modern, high-converting, SEO-friendly multi-page web platform to:
1. Establish digital authority as Bangladesh's trusted distributor of **Kasper Elevators** and complete vertical transportation & power solutions.
2. Showcase all product lines (Elevators, Escalators, Moving Walks, Generators, ARD) with technical specifications, COP/LOP interfaces, and shaft layout drawings.
3. Convert B2B & B2C visitors into qualified leads via **Get a Quote / Free Condition Report** and **24/7 Emergency Maintenance** forms backed by Supabase.
4. Deploy reliably on **Vercel (Free Tier)** + **Supabase (Free Tier)**.

## 2. Target Users
- **Real Estate Developers & Architects:** Need shaft dimensions (`CW×CD`, `SW×SD`, `OH`, `PD`), load/speed specs, and layout drawings.
- **Hospitals, Malls & Factories:** Need Bed Elevators (`KA-BGL`), Heavy Cargo Lifts (`KA-FG` up to 8000kg), Escalators (`KA-ESM`/`KEP`), and Diesel Generators/ATS/ARD.
- **Homeowners / Villa Builders:** Need compact Villa/Home Lifts (`KA-VIG` 400kg) and Panorama Lifts (`KA-VGL`).
- **Existing Building Owners:** Need Modernization, 3-tier Maintenance packages, Repair, and 24/7 emergency support.

## 3. Core Features & Pages
1. **Home (`/`):** Video + 3D Elevator Hero, GSAP Floor-Indicator Scroll, Partner Trust Marquee, Product Bento Grid, 80-Year Heritage Timeline, Services Overview, Global/Local Projects, 24/7 Hotline CTA.
2. **About (`/about`):** VTS Story (since 2008), Mission, *7 Principles Customer Focus*, 5 Core Values, Organogram & Management/Technical Team Directory, Dhaka HQ & Branch Offices (Khilgaon, Mohammadpur, Gopalganj, Khulna, Rajshahi).
3. **Products (`/products` & `/products/[slug]`):** Filterable catalog + detailed spec pages with COP/LOP Man-Machine Interface showcase and zoomable Shaft Layout Drawings.
4. **Services (`/services`):** Installation, Modernization, 3-Level Maintenance Packages, Repair, Generator & ARD Services, Working Tools & QA.
5. **Projects (`/projects`):** Filterable Global (Germany, UAE, South Korea, etc.) & Bangladesh project portfolio.
6. **Gallery (`/gallery`):** Full showcase of all 47+ catalog/product images and 3 promotional videos (`vidoe1.mp4`–`vidoe3.mp4`).
7. **Contact (`/contact`):** Tabbed Quote Request & 24/7 Emergency Service forms connected to Supabase, plus branch contact cards.

## 4. Non-Goals (Phase 1)
- Online payment / e-commerce checkout (elevators & generators are quote-based B2B/B2C).
- Full ERP/HR payroll system.
