"use server";

import { createClient } from "@/lib/supabase/server";
import { escapeHtml, sendNotificationEmail } from "@/lib/email";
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

  const data = parsed.data;
  let savedToDb = false;

  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    try {
      const supabase = await createClient();
      const { error } = await supabase.from("quote_requests").insert({
        full_name: data.full_name,
        company_name: data.company_name || null,
        phone: data.phone,
        email: data.email || null,
        city: data.city,
        product_category: data.product_category,
        floors_count: data.floors_count ?? null,
        capacity_kg: data.capacity_kg ?? null,
        service_type: data.service_type,
        message: data.message || null,
      });
      if (!error) savedToDb = true;
    } catch {
      // Continue to attempt email notification even if DB is temporarily unreachable
    }
  }

  const emailResult = await sendNotificationEmail({
    subject: `[VTS Quote] ${data.product_category} — ${data.full_name} (${data.city})`,
    replyTo: data.email || undefined,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;border:1px solid #e2e8f0;border-radius:10px;padding:20px;">
        <h2 style="color:#07162e;margin-top:0;">New Quote Request — VTS Bangladesh</h2>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr><td style="padding:6px 0;color:#64748b;">Full Name:</td><td style="font-weight:600;">${escapeHtml(data.full_name)}</td></tr>
          <tr><td style="padding:6px 0;color:#64748b;">Company:</td><td>${escapeHtml(data.company_name || "N/A")}</td></tr>
          <tr><td style="padding:6px 0;color:#64748b;">Phone:</td><td style="font-weight:600;">${escapeHtml(data.phone)}</td></tr>
          <tr><td style="padding:6px 0;color:#64748b;">Email:</td><td>${escapeHtml(data.email || "N/A")}</td></tr>
          <tr><td style="padding:6px 0;color:#64748b;">City:</td><td>${escapeHtml(data.city)}</td></tr>
          <tr><td style="padding:6px 0;color:#64748b;">Product:</td><td style="font-weight:600;color:#0f294a;">${escapeHtml(data.product_category)}</td></tr>
          <tr><td style="padding:6px 0;color:#64748b;">Service Scope:</td><td>${escapeHtml(data.service_type)}</td></tr>
          <tr><td style="padding:6px 0;color:#64748b;">Floors / Stops:</td><td>${data.floors_count ?? "Not specified"}</td></tr>
          <tr><td style="padding:6px 0;color:#64748b;">Message:</td><td>${escapeHtml(data.message || "None")}</td></tr>
        </table>
      </div>
    `,
  });

  if (!savedToDb && !emailResult.sent) {
    return {
      success: false,
      message:
        "Unable to submit right now. Please ensure Supabase or Resend env vars are configured, or call +8801766616255.",
    };
  }

  return {
    success: true,
    message:
      "Quote request received! Our engineering team has been notified and will contact you within 12 business hours.",
  };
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

  const data = parsed.data;
  let savedToDb = false;

  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    try {
      const supabase = await createClient();
      const { error } = await supabase.from("service_tickets").insert({
        contact_name: data.contact_name,
        phone: data.phone,
        building_name: data.building_name,
        address: data.address,
        equipment_type: data.equipment_type,
        urgency: data.urgency,
        issue_description: data.issue_description,
      });
      if (!error) savedToDb = true;
    } catch {
      // Continue to attempt email notification
    }
  }

  const emailResult = await sendNotificationEmail({
    subject: `[VTS ${data.urgency.toUpperCase()}] Service Ticket — ${data.building_name}`,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;border:1px solid #fecaca;border-radius:10px;padding:20px;">
        <h2 style="color:#991b1b;margin-top:0;">24/7 Service &amp; Maintenance Ticket</h2>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr><td style="padding:6px 0;color:#64748b;">Contact Person:</td><td style="font-weight:600;">${escapeHtml(data.contact_name)}</td></tr>
          <tr><td style="padding:6px 0;color:#64748b;">Phone:</td><td style="font-weight:600;">${escapeHtml(data.phone)}</td></tr>
          <tr><td style="padding:6px 0;color:#64748b;">Building:</td><td style="font-weight:600;">${escapeHtml(data.building_name)}</td></tr>
          <tr><td style="padding:6px 0;color:#64748b;">Address:</td><td>${escapeHtml(data.address)}</td></tr>
          <tr><td style="padding:6px 0;color:#64748b;">Equipment:</td><td>${escapeHtml(data.equipment_type)}</td></tr>
          <tr><td style="padding:6px 0;color:#64748b;">Urgency:</td><td style="font-weight:700;color:#b91c1c;">${escapeHtml(data.urgency)}</td></tr>
          <tr><td style="padding:6px 0;color:#64748b;">Issue:</td><td>${escapeHtml(data.issue_description)}</td></tr>
        </table>
      </div>
    `,
  });

  if (!savedToDb && !emailResult.sent) {
    return {
      success: false,
      message: "Unable to log service ticket. For urgent issues, call +8801766616255.",
    };
  }

  return {
    success: true,
    message: "Service ticket logged! Our 24/7 dispatch team has been notified via email.",
  };
}
