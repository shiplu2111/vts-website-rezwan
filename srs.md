# Software Requirements Specification (`srs.md`)

**System:** VTS (Vertical Transportation System) Web Application  
**Architecture:** Next.js App Router (SSR/SSG) + Supabase (PostgreSQL + Storage)

---

## 1. Functional Requirements

| ID | Requirement | Description |
| :--- | :--- | :--- |
| **FR-01** | **Multi-Page Navigation** | Responsive header with links to Home, About, Products, Services, Projects, Gallery, Contact, and a 24/7 Hotline CTA (`+8801766616255`). |
| **FR-02** | **3D & Motion Hero** | Interactive Three.js elevator shaft/cabin preview combined with muted autoplay video (`vidoe1.mp4`) and GSAP ScrollTrigger floor indicator. |
| **FR-03** | **Product Catalog & Filtering** | Filter products by category (`Elevator`, `Escalator`, `Moving Walk`, `Generator`, `ARD`), load capacity (`400kg–8000kg`), and speed (`0.5m/s–7m/s`). |
| **FR-04** | **Technical Spec & Layout Viewer** | `/products/[slug]` displays rated load, speed, car/shaft/pit dimensions, COP/LOP interface panels, and zoomable layout drawings. |
| **FR-05** | **Media Gallery** | `/gallery` renders all images (`Assets/image*.jpeg`) and videos (`vidoe1.mp4`–`vidoe3.mp4`) with category filters and modal lightbox. |
| **FR-06** | **Quote Request Submission** | Users can submit product/modernization/condition-report requests on `/contact`; validated via Zod and stored in Supabase `quote_requests`. |
| **FR-07** | **24/7 Service Ticket Submission** | Building owners can submit maintenance/repair/emergency tickets on `/contact`; stored in Supabase `service_tickets`. |
| **FR-08** | **SEO & Indexing** | Dynamic `sitemap.xml`, `robots.txt`, per-route `metadata`, OpenGraph tags, and JSON-LD structured data. |

---

## 2. Non-Functional Requirements
- **Performance:** Target Lighthouse Performance >= 85, SEO >= 95, Accessibility >= 90.
- **Responsiveness:** Full support for Mobile (`375px+`), Tablet (`768px+`), and Desktop (`1280px+`).
- **Security:** Supabase RLS enabled on all tables; server-side Zod validation; zero exposed service-role keys in client bundles.
- **Compatibility:** Latest Chrome, Edge, Firefox, Safari (Desktop & Mobile).

---

## 3. Supabase Database Schema (PostgreSQL)

### Table 1: `quote_requests`
```sql
CREATE TABLE public.quote_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  company_name TEXT,
  phone TEXT NOT NULL,
  email TEXT,
  city TEXT DEFAULT 'Dhaka',
  product_category TEXT NOT NULL, -- Passenger, Panorama, Hospital, Cargo, Car, Villa, Escalator, Generator, ARD
  floors_count INTEGER,
  capacity_kg INTEGER,
  service_type TEXT NOT NULL DEFAULT 'New Installation', -- New Installation, Modernization, Free Condition Report
  message TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

### Table 2: `service_tickets`
```sql
CREATE TABLE public.service_tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  building_name TEXT NOT NULL,
  address TEXT NOT NULL,
  equipment_type TEXT NOT NULL, -- Elevator, Escalator, Generator, ARD
  urgency TEXT NOT NULL DEFAULT 'normal', -- normal, urgent, emergency_24x7
  issue_description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

### RLS Policies
- Enable RLS on both tables.
- Allow `anon` + `authenticated` `INSERT` only (so visitors can submit forms without exposing other customers' leads).
- Restrict `SELECT` / `UPDATE` / `DELETE` to authenticated admin users only.

---

## 4. Target Folder Structure
```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── sitemap.ts
│   ├── robots.ts
│   ├── about/page.tsx
│   ├── products/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── services/page.tsx
│   ├── projects/page.tsx
│   ├── gallery/page.tsx
│   └── contact/page.tsx
├── components/
│   ├── layout/ (Navbar, Footer, ElevatorScrollIndicator)
│   ├── three/ (ElevatorHeroCanvas)
│   ├── sections/ (Hero, PartnerMarquee, ProductBento, HeritageTimeline, ...)
│   └── forms/ (QuoteForm, ServiceTicketForm)
├── data/ (products.ts, projects.ts, team.ts, services.ts, gallery.ts)
├── lib/
│   ├── supabase/ (client.ts, server.ts)
│   └── validations/ (contact.ts)
└── types/ (index.ts)
```
