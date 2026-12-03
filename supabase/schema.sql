-- =============================================================================
-- VTS (Vertical Transportation System) — Supabase PostgreSQL Schema
-- =============================================================================

-- 1. Quote & Consultation Requests Table
CREATE TABLE IF NOT EXISTS public.quote_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  company_name TEXT,
  phone TEXT NOT NULL,
  email TEXT,
  city TEXT NOT NULL DEFAULT 'Dhaka',
  product_category TEXT NOT NULL,
  floors_count INTEGER CHECK (floors_count IS NULL OR floors_count > 0),
  capacity_kg INTEGER CHECK (capacity_kg IS NULL OR capacity_kg > 0),
  service_type TEXT NOT NULL DEFAULT 'New Installation',
  message TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. 24/7 Maintenance & Emergency Service Tickets Table
CREATE TABLE IF NOT EXISTS public.service_tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  building_name TEXT NOT NULL,
  address TEXT NOT NULL,
  equipment_type TEXT NOT NULL,
  urgency TEXT NOT NULL DEFAULT 'normal',
  issue_description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes for fast filtering by status & recent submissions
CREATE INDEX IF NOT EXISTS idx_quote_requests_created_at ON public.quote_requests (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_quote_requests_status ON public.quote_requests (status);
CREATE INDEX IF NOT EXISTS idx_service_tickets_created_at ON public.service_tickets (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_service_tickets_urgency_status ON public.service_tickets (urgency, status);

-- =============================================================================
-- Row Level Security (RLS)
-- =============================================================================
ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_tickets ENABLE ROW LEVEL SECURITY;

-- Allow anonymous & authenticated visitors to submit forms (INSERT only)
CREATE POLICY "Allow public quote submission"
  ON public.quote_requests
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow public service ticket submission"
  ON public.service_tickets
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Only authenticated admin users (or service_role) can read/update leads
-- Note: Add admin role check via app_metadata when admin dashboard is enabled:
-- CREATE POLICY "Admins can view quote requests"
--   ON public.quote_requests FOR SELECT TO authenticated
--   USING ( (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin' );
