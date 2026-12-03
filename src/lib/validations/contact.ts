import { z } from "zod";

export const quoteRequestSchema = z.object({
  full_name: z.string().trim().min(2, "Full name is required (min 2 characters).").max(120),
  company_name: z.string().trim().max(150).optional().or(z.literal("")),
  phone: z
    .string()
    .trim()
    .min(8, "Valid phone number is required.")
    .max(25),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  city: z.string().trim().min(2).max(80).default("Dhaka"),
  product_category: z.string().trim().min(2, "Please select a product category."),
  floors_count: z.coerce.number().int().positive().max(200).nullable().optional(),
  capacity_kg: z.coerce.number().int().positive().max(20000).nullable().optional(),
  service_type: z
    .enum(["New Installation", "Modernization", "Free Condition Report", "Maintenance Package"])
    .default("New Installation"),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

export const serviceTicketSchema = z.object({
  contact_name: z.string().trim().min(2, "Contact name is required.").max(120),
  phone: z.string().trim().min(8, "Valid emergency contact number is required.").max(25),
  building_name: z.string().trim().min(2, "Building or project name is required.").max(150),
  address: z.string().trim().min(5, "Full address is required.").max(300),
  equipment_type: z.enum(["Elevator", "Escalator", "Moving Walk", "Generator", "ARD"]),
  urgency: z.enum(["normal", "urgent", "emergency_24x7"]).default("normal"),
  issue_description: z
    .string()
    .trim()
    .min(10, "Please describe the issue (at least 10 characters).")
    .max(2000),
});

export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;
export type ServiceTicketInput = z.infer<typeof serviceTicketSchema>;
