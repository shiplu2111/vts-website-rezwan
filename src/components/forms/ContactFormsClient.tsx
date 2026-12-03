"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import {
  submitQuoteRequest,
  submitServiceTicket,
  type ActionResult,
} from "@/app/actions/contact";

export function ContactFormsClient({
  defaultTab = "quote",
  defaultProduct = "Passenger Elevator (KA-PGL)",
}: {
  defaultTab?: "quote" | "service";
  defaultProduct?: string;
}) {
  const [isPending, startTransition] = useTransition();
  const [quoteFeedback, setQuoteFeedback] = useState<ActionResult | null>(null);
  const [ticketFeedback, setTicketFeedback] = useState<ActionResult | null>(null);

  const handleQuoteSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setQuoteFeedback(null);

    startTransition(async () => {
      const res = await submitQuoteRequest({
        full_name: String(fd.get("full_name") || ""),
        company_name: String(fd.get("company_name") || ""),
        phone: String(fd.get("phone") || ""),
        email: String(fd.get("email") || ""),
        city: String(fd.get("city") || "Dhaka"),
        product_category: String(fd.get("product_category") || defaultProduct),
        floors_count: fd.get("floors_count") ? Number(fd.get("floors_count")) : null,
        capacity_kg: fd.get("capacity_kg") ? Number(fd.get("capacity_kg")) : null,
        service_type: (fd.get("service_type") as "New Installation") || "New Installation",
        message: String(fd.get("message") || ""),
      });
      setQuoteFeedback(res);
      if (res.success) form.reset();
    });
  };

  const handleTicketSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setTicketFeedback(null);

    startTransition(async () => {
      const res = await submitServiceTicket({
        contact_name: String(fd.get("contact_name") || ""),
        phone: String(fd.get("phone") || ""),
        building_name: String(fd.get("building_name") || ""),
        address: String(fd.get("address") || ""),
        equipment_type: (fd.get("equipment_type") as "Elevator") || "Elevator",
        urgency: (fd.get("urgency") as "normal") || "normal",
        issue_description: String(fd.get("issue_description") || ""),
      });
      setTicketFeedback(res);
      if (res.success) form.reset();
    });
  };

  return (
    <Card className="p-6 sm:p-8">
      <Tabs defaultValue={defaultTab}>
        <TabsList className="w-full justify-start">
          <TabsTrigger value="quote">Request Product Quote</TabsTrigger>
          <TabsTrigger value="service">24/7 Maintenance &amp; Repair</TabsTrigger>
        </TabsList>

        {/* Tab 1: Quote Request */}
        <TabsContent value="quote">
          <form onSubmit={handleQuoteSubmit} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="full_name">Full Name *</Label>
                <Input id="full_name" name="full_name" required placeholder="e.g. Tariqul Islam" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company_name">Company / Developer</Label>
                <Input id="company_name" name="company_name" placeholder="Optional" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone / WhatsApp *</Label>
                <Input id="phone" name="phone" required placeholder="+88017..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" placeholder="you@company.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="product_category">Product / Solution *</Label>
                <select
                  id="product_category"
                  name="product_category"
                  defaultValue={defaultProduct}
                  className="flex h-11 w-full rounded-lg border border-white/15 bg-[#07162e]/80 px-3 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
                >
                  <option value="Passenger Elevator (KA-PGL)">Passenger Elevator (KA-PGL)</option>
                  <option value="Machine Roomless (KA-MRL)">Machine Roomless (KA-MRL)</option>
                  <option value="Panorama Elevator (KA-VGL)">Panorama Elevator (KA-VGL)</option>
                  <option value="Hospital Bed Elevator (KA-BGL)">Hospital Bed Elevator (KA-BGL)</option>
                  <option value="Freight / Cargo Lift (KA-FG)">Freight / Cargo Lift (KA-FG)</option>
                  <option value="Automobile Car Lift (KA-CG)">Automobile Car Lift (KA-CG)</option>
                  <option value="Villa / Home Lift (KA-VIG)">Villa / Home Lift (KA-VIG)</option>
                  <option value="Escalator & Moving Walk">Escalator &amp; Moving Walk</option>
                  <option value="Diesel Generator / ATS / ARD">Diesel Generator / ATS / ARD</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="service_type">Service Scope *</Label>
                <select
                  id="service_type"
                  name="service_type"
                  className="flex h-11 w-full rounded-lg border border-white/15 bg-[#07162e]/80 px-3 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
                >
                  <option value="New Installation">New Installation</option>
                  <option value="Modernization">Modernization</option>
                  <option value="Free Condition Report">Free Condition Report</option>
                  <option value="Maintenance Package">Maintenance Package</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="floors_count">Number of Floors / Stops</Label>
                <Input id="floors_count" name="floors_count" type="number" min={1} placeholder="e.g. 10" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">City / Project Location *</Label>
                <Input id="city" name="city" defaultValue="Dhaka" required />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Project Details / Shaft Notes</Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Share shaft size, capacity (kg), or timeline..."
              />
            </div>

            {quoteFeedback && (
              <div
                role="status"
                className={`flex items-center gap-2.5 rounded-xl border p-3.5 text-sm ${
                  quoteFeedback.success
                    ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200"
                    : "border-rose-400/40 bg-rose-500/15 text-rose-200"
                }`}
              >
                {quoteFeedback.success ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                ) : (
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                )}
                {quoteFeedback.message}
              </div>
            )}

            <Button type="submit" size="lg" disabled={isPending} className="w-full sm:w-auto">
              {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
              Submit Quote Request
            </Button>
          </form>
        </TabsContent>

        {/* Tab 2: 24/7 Service Ticket */}
        <TabsContent value="service">
          <form onSubmit={handleTicketSubmit} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="contact_name">Contact Person *</Label>
                <Input id="contact_name" name="contact_name" required placeholder="Building Manager / Owner" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ticket_phone">Phone Number *</Label>
                <Input id="ticket_phone" name="phone" required placeholder="+88017..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="building_name">Building / Site Name *</Label>
                <Input id="building_name" name="building_name" required placeholder="e.g. Lakeview Tower" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="equipment_type">Equipment Type *</Label>
                <select
                  id="equipment_type"
                  name="equipment_type"
                  className="flex h-11 w-full rounded-lg border border-white/15 bg-[#07162e]/80 px-3 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
                >
                  <option value="Elevator">Elevator</option>
                  <option value="Escalator">Escalator</option>
                  <option value="Moving Walk">Moving Walk</option>
                  <option value="Generator">Generator</option>
                  <option value="ARD">ARD (Auto Rescue Device)</option>
                </select>
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="address">Full Site Address *</Label>
                <Input id="address" name="address" required placeholder="Road, Sector, Area, City" />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="urgency">Urgency Level *</Label>
                <select
                  id="urgency"
                  name="urgency"
                  className="flex h-11 w-full rounded-lg border border-white/15 bg-[#07162e]/80 px-3 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
                >
                  <option value="normal">Normal Maintenance / Inspection</option>
                  <option value="urgent">Urgent Fault (Same-Day)</option>
                  <option value="emergency_24x7">24/7 Emergency Shutdown / Trapped</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="issue_description">Issue Description *</Label>
              <Textarea
                id="issue_description"
                name="issue_description"
                required
                placeholder="Describe fault code, door/leveling issue, or generator alarm..."
              />
            </div>

            {ticketFeedback && (
              <div
                role="status"
                className={`flex items-center gap-2.5 rounded-xl border p-3.5 text-sm ${
                  ticketFeedback.success
                    ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200"
                    : "border-rose-400/40 bg-rose-500/15 text-rose-200"
                }`}
              >
                {ticketFeedback.success ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                ) : (
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                )}
                {ticketFeedback.message}
              </div>
            )}

            <Button type="submit" size="lg" disabled={isPending} className="w-full sm:w-auto">
              {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
              Dispatch Service Ticket
            </Button>
          </form>
        </TabsContent>
      </Tabs>
    </Card>
  );
}
