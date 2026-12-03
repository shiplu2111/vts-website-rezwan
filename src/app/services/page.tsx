import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Cpu, PhoneCall, ShieldCheck, Wrench, Zap } from "lucide-react";
import { SERVICES } from "@/data/services";
import { COMPANY_INFO } from "@/data/company";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Services — Installation, Modernization & 24/7 Maintenance",
  description:
    "Turnkey elevator & escalator installation, modernization, 3-tier maintenance packages, diesel generator servicing, and ARD safety systems across Bangladesh.",
};

const GENERATOR_SPARES = [
  "Generator Controllers & VTMS",
  "AVR (Automatic Voltage Regulator)",
  "ATS (Automatic Transfer Switch)",
  "Smart Battery Chargers & Relays",
  "Air, Lube Oil & Fuel Filters",
  "Pistons, Rings & Fuel Injectors",
  "Ducting, Silencers & Sensors",
  "ARD Maintenance-Free Batteries & Racks",
];

export default function ServicesPage() {
  return (
    <div className="bg-blueprint min-h-screen py-16">
      <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <Badge variant="gold">365-Day Engineering Support</Badge>
          <h1 className="font-[family-name:var(--font-jakarta)] text-3xl font-extrabold text-white sm:text-5xl">
            Complete Lifecycle <span className="text-[#f3d778]">Services &amp; Power</span>
          </h1>
          <p className="text-slate-300">
            From new high-rise installations to free modernization condition reports, 3-tier
            maintenance packages, and 24/7 emergency fault recovery.
          </p>
        </div>

        {/* 4 Core Service Pillars */}
        <div className="grid gap-6 md:grid-cols-2">
          {SERVICES.map((service) => (
            <Card key={service.id} className="p-7 space-y-4">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#d4af37]/15 text-[#f3d778]">
                  <Wrench className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-white">
                    {service.title}
                  </h2>
                  <p className="text-xs font-medium text-[#d4af37]">{service.subtitle}</p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-300">{service.description}</p>
              <ul className="space-y-2 pt-2">
                {service.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    {h}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        {/* Power Sector, ARD & Video Showcase */}
        <section className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-6">
            <Badge variant="gold" className="gap-1.5">
              <Zap className="h-3.5 w-3.5" />
              Power Sector &amp; ARD Safety
            </Badge>
            <h2 className="font-[family-name:var(--font-jakarta)] text-2xl font-bold text-white sm:text-3xl">
              Generator Servicing, ATS &amp; Warehouse Spare Parts
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Our warehouse stocks critical spare parts for diesel/portable generators and Auto Rescue
              Devices (ARD), supported by calibrated diagnostic equipment (Fluke clamp meters, Sanwa
              multimeters, earth testers, compression testers).
            </p>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {GENERATOR_SPARES.map((part) => (
                <div
                  key={part}
                  className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#0d2347]/70 px-3.5 py-2.5 text-xs font-medium text-slate-200"
                >
                  <Cpu className="h-3.5 w-3.5 shrink-0 text-[#d4af37]" />
                  {part}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#d4af37]/30 bg-[#040d1d]">
              <video
                controls
                muted
                playsInline
                preload="metadata"
                poster="/assets/images/image20.jpeg"
                className="aspect-video w-full object-cover"
              >
                <source src="/assets/videos/vidoe3.mp4" type="video/mp4" />
              </video>
              <div className="flex items-center justify-between px-4 py-3 text-xs text-slate-400">
                <span>VTS Field Engineering &amp; Safety Commissioning</span>
                <span className="inline-flex items-center gap-1 text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" /> 12h SLA
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <Card className="flex flex-col items-center justify-between gap-6 p-8 text-center lg:flex-row lg:text-left">
          <div>
            <h2 className="font-[family-name:var(--font-jakarta)] text-2xl font-bold text-white">
              Need Urgent Repair or a Free Modernization Report?
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Our 24/7 technical dispatch team is ready across Dhaka, Gopalganj, Khulna, and Rajshahi.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/contact?tab=service">Log 24/7 Service Ticket</Link>
            </Button>
            <Button asChild variant="outline">
              <a href={`tel:${COMPANY_INFO.hotline}`}>
                <PhoneCall className="h-4 w-4" />
                {COMPANY_INFO.hotlineDisplay}
              </a>
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
