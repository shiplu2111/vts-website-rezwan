"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, PhoneCall, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { COMPANY_INFO } from "@/data/company";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#d4af37]/20 bg-[#07162e]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative h-11 w-14 overflow-hidden rounded-lg border border-[#d4af37]/30 bg-white p-0.5">
            <Image
              src="/assets/brand/logo.jpeg"
              alt="VTS Logo"
              fill
              sizes="56px"
              className="object-contain"
              priority
            />
          </div>
          <div className="hidden sm:block">
            <p className="font-[family-name:var(--font-jakarta)] text-sm font-bold tracking-wider text-white group-hover:text-[#f3d778] transition-colors">
              VERTICAL TRANSPORTATION
            </p>
            <p className="text-[11px] font-medium tracking-widest text-[#d4af37] uppercase">
              Authorized Kasper Partner
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-[#d4af37]/15 text-[#f3d778]"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTAs */}
        <div className="flex items-center gap-3">
          <a
            href={`tel:${COMPANY_INFO.hotline}`}
            className="hidden md:inline-flex items-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 transition-colors"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <PhoneCall className="h-3.5 w-3.5" />
            24/7: {COMPANY_INFO.hotlineDisplay}
          </a>

          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/contact">Get Quote</Link>
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-slate-200 hover:bg-white/10 lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#07162e]/95 px-4 py-5 lg:hidden">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-lg px-4 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-[#d4af37]/15 text-[#f3d778]"
                      : "text-slate-200 hover:bg-white/5"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={`tel:${COMPANY_INFO.hotline}`}
              className="mt-2 flex items-center justify-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-300"
            >
              <PhoneCall className="h-4 w-4" />
              24/7 Hotline: {COMPANY_INFO.hotlineDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
