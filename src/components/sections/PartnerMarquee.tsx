import { COMPANY_INFO } from "@/data/company";

export function PartnerMarquee() {
  const items = [...COMPANY_INFO.partners, ...COMPANY_INFO.partners];

  return (
    <section
      aria-label="Authorized Partner Brands"
      className="overflow-hidden border-b border-white/10 bg-[#040d1d] py-6"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-3 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-slate-400">
          Global Elevator &amp; Power Generation Partners
        </p>
      </div>
      <div className="flex w-max animate-marquee items-center gap-12 px-6">
        {items.map((partner, idx) => (
          <div
            key={`${partner}-${idx}`}
            className="flex items-center gap-3 rounded-full border border-white/10 bg-[#0d2347]/60 px-6 py-2.5 text-sm font-bold tracking-wider text-slate-200 uppercase"
          >
            <span className="h-2 w-2 rounded-full bg-[#d4af37]" />
            {partner}
          </div>
        ))}
      </div>
    </section>
  );
}
