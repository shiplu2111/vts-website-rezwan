"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, PhoneCall, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ElevatorHeroCanvasWrapper } from "@/components/three/ElevatorHeroCanvasWrapper";
import { COMPANY_INFO } from "@/data/company";

export function HomeHero() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden border-b border-white/10 bg-[#07162e]">
      {/* Background Video Layer */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/assets/brand/cover.jpeg"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-25"
      >
        <source src="/assets/videos/vidoe1.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-[#07162e]/85 via-[#07162e]/75 to-[#07162e]" />
      <div className="bg-blueprint absolute inset-0 opacity-60" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="space-y-6 lg:col-span-7"
        >
          <Badge variant="gold" className="gap-2 py-1.5">
            <ShieldCheck className="h-3.5 w-3.5" />
            Authorized Distributor of Kasper Elevator (German Heritage Since 1945)
          </Badge>

          <h1 className="font-[family-name:var(--font-jakarta)] text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Moving People.{" "}
            <span className="bg-gradient-to-r from-[#f3d778] via-[#d4af37] to-[#f3d778] bg-clip-text text-transparent">
              Connecting Spaces.
            </span>
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Since 2008, <strong className="text-white">Vertical Transportation System (VTS)</strong>{" "}
            delivers precision passenger, panorama, hospital, cargo, car &amp; villa elevators,
            escalators, moving walks, and backup power generators across Bangladesh—backed by{" "}
            <span className="text-[#f3d778]">24/7 emergency engineering support</span>.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button asChild size="lg">
              <Link href="/products">
                Explore Elevators &amp; Specs
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">Request Free Quote</Link>
            </Button>
            <a
              href={`tel:${COMPANY_INFO.hotline}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 hover:text-emerald-200"
            >
              <PhoneCall className="h-4 w-4" />
              24/7 Hotline: {COMPANY_INFO.hotlineDisplay}
            </a>
          </div>

          {/* Key Specs Strip */}
          <div className="grid grid-cols-2 gap-4 pt-6 sm:grid-cols-4">
            {[
              { value: "2008", label: "Est. in Bangladesh" },
              { value: "7.0 m/s", label: "High-Speed Rated" },
              { value: "8,000 kg", label: "Max Cargo Load" },
              { value: "365 Days", label: "24/7 SLA Support" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/10 bg-[#0d2347]/70 p-3.5 backdrop-blur-md"
              >
                <p className="font-mono text-xl font-bold text-[#f3d778]">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-xs text-slate-300">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right 3D Interactive Elevator Shaft */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="relative lg:col-span-5"
        >
          <div className="rounded-3xl border border-[#d4af37]/30 bg-[#0d2347]/50 p-4 shadow-2xl backdrop-blur-xl">
            <div className="mb-2 flex items-center justify-between px-2">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#d4af37]">
                Interactive 3D Cabin Preview
              </span>
              <span className="font-mono text-[11px] text-emerald-300">
                VVVF • CAN-BUS
              </span>
            </div>
            <ElevatorHeroCanvasWrapper />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
