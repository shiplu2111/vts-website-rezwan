import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, PhoneCall, ShieldCheck } from "lucide-react";
import { COMPANY_INFO, OFFICES } from "@/data/company";

export function Footer() {
  return (
    <footer className="border-t border-[#d4af37]/20 bg-[#040d1d] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-16 overflow-hidden rounded-lg bg-white p-1">
                <Image
                  src="/assets/brand/logo.jpeg"
                  alt="VTS Vertical Transportation System"
                  fill
                  sizes="64px"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-[family-name:var(--font-jakarta)] text-base font-bold text-white">
                  VTS Bangladesh
                </p>
                <p className="text-xs text-[#d4af37]">{COMPANY_INFO.tagline}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Established in {COMPANY_INFO.foundedYear}. Authorized distributor of{" "}
              <span className="text-slate-200 font-medium">Kasper Elevator Co., Ltd.</span>{" "}
              Supplying elevators, escalators, moving walks, generators, and ARD safety systems across Bangladesh.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-3 py-1 text-xs font-medium text-[#f3d778]">
              <ShieldCheck className="h-3.5 w-3.5" />
              {COMPANY_INFO.safetyMotto}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-[family-name:var(--font-jakarta)] text-sm font-bold uppercase tracking-wider text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/about" className="hover:text-[#f3d778] transition-colors">About VTS</Link></li>
              <li><Link href="/products" className="hover:text-[#f3d778] transition-colors">Elevator &amp; Power Catalog</Link></li>
              <li><Link href="/services" className="hover:text-[#f3d778] transition-colors">Installation &amp; Maintenance</Link></li>
              <li><Link href="/projects" className="hover:text-[#f3d778] transition-colors">Global &amp; Local Projects</Link></li>
              <li><Link href="/gallery" className="hover:text-[#f3d778] transition-colors">Media &amp; Video Gallery</Link></li>
              <li><Link href="/contact" className="hover:text-[#f3d778] transition-colors">Request Free Quote</Link></li>
            </ul>
          </div>

          {/* Offices */}
          <div>
            <h3 className="font-[family-name:var(--font-jakarta)] text-sm font-bold uppercase tracking-wider text-white">
              Offices
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              {OFFICES.slice(0, 2).map((office) => (
                <li key={office.name} className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                  <div>
                    <span className="font-medium text-slate-200">{office.name}:</span>{" "}
                    {office.address}
                  </div>
                </li>
              ))}
              <li className="text-xs text-slate-400 pt-1">
                <span className="font-semibold text-slate-200">Regional Branches:</span>{" "}
                Gopalganj • Khulna • Rajshahi
              </li>
            </ul>
          </div>

          {/* 24/7 Support */}
          <div>
            <h3 className="font-[family-name:var(--font-jakarta)] text-sm font-bold uppercase tracking-wider text-white">
              24/7 Hotline &amp; Support
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href={`tel:${COMPANY_INFO.hotline}`}
                className="flex items-center gap-2 font-mono text-base font-bold text-[#f3d778] hover:underline"
              >
                <PhoneCall className="h-4 w-4" />
                {COMPANY_INFO.hotline}
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2 text-slate-300 hover:text-white"
              >
                <Mail className="h-4 w-4 text-[#d4af37]" />
                {COMPANY_INFO.email}
              </a>
              <p className="text-xs leading-relaxed text-slate-400">
                {COMPANY_INFO.supportHours}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p>
            Partners: {COMPANY_INFO.partners.join(" • ")}
          </p>
        </div>
      </div>
    </footer>
  );
}
