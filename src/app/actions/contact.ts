"use server";

import { createClient } from "@/lib/supabase/server";
import {
  quoteRequestSchema,
  serviceTicketSchema,
  type QuoteRequestInput,
  type ServiceTicketInput,
} from "@/lib/validations/contact";

export interface ActionResult {
  success: boolean;
  message: string;
}

export async function submitQuoteRequest(
  payload: QuoteRequestInput
): Promise<ActionResult> {
  const parsed = quoteRequestSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message || "Invalid form data.",
    };
  }

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return {
      success: false,
      message:
        "Supabase environment variables are not configured yet. Please add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local.",
    };
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.from("quote_requests").insert({
      full_name: parsed.data.full_name,
      company_name: parsed.data.company_name || null,
      phone: parsed.data.phone,
      email: parsed.data.email || null,
      city: parsed.data.city,
      product_category: parsed.data.product_category,
      floors_count: parsed.data.floors_count ?? null,
      capacity_kg: parsed.data.capacity_kg ?? null,
      service_type: parsed.data.service_type,
      message: parsed.data.message || null,
    });

    if (error) {
      return {
        success: false,
        message: "Unable to save request right now. Please call our 24/7 hotline.",
      };
    }

    return {
      success: true,
      message: "Quote request received! Our engineering team will contact you within 12 business hours.",
    };
  } catch {
    return {
      success: false,
      message: "Network error submitting request. Please call +8801766616255.",
    };
  }
}

export async function submitServiceTicket(
  payload: ServiceTicketInput
): Promise<ActionResult> {
  const parsed = serviceTicketSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message || "Invalid ticket details.",
    };
  }

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return {
      success: false,
      message:
        "Supabase environment variables are not configured yet. Please add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local.",
    };
  }

  try {
    const supabase = await createClient();
    const { error } = await supabase.from("service_tickets").insert({
      contact_name: parsed.data.contact_name,
      phone: parsed.data.phone,
      building_name: parsed.data.building_name,
      address: parsed.data.address,
      equipment_type: parsed.data.equipment_type,
      urgency: parsed.data.urgency,
      issue_description: parsed.data.issue_description,
    });

    if (error) {
      return {
        success: false,
        message: "Unable to log service ticket. For urgent issues, call +8801766616255.",
      };
    }

    return {
      success: true,
      message: "Service ticket logged! Our 24/7 dispatch team has been notified.",
    };
  } catch {
    return {
      success: false,
      message: "Network error submitting ticket. Please call +8801766616255.",
    };
  }
}
