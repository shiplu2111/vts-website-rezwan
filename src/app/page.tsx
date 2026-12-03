import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Building2, Globe2, PhoneCall, Wrench } from "lucide-react";
import { HomeHero } from "@/components/sections/HomeHero";
import { PartnerMarquee } from "@/components/sections/PartnerMarquee";
import { HeritageTimeline } from "@/components/sections/HeritageTimeline";
import { ElevatorScrollIndicator } from "@/components/layout/ElevatorScrollIndicator";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PRODUCTS } from "@/data/products";
import { PROJECTS, SERVICES } from "@/data/services";
import { COMPANY_INFO } from "@/data/company";

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured);

  return (
    <>
      <ElevatorScrollIndicator />
      <HomeHero />
      <PartnerMarquee />

      {/* Featured Products Bento */}
      <section className="bg-blueprint border-b border-white/10 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <Badge variant="gold">Product Series</Badge>
              <h2 className="mt-3 font-[family-name:var(--font-jakarta)] text-3xl font-bold text-white sm:text-4xl">
                Vertical Mobility &amp; Power Solutions
              </h2>
            </div>
            <Button asChild variant="outline">
              <Link href="/products">
                View All 9 Product Lines
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <Card
                key={product.slug}
                className="group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#d4af37]/50"
              >
                <div className="relative h-52 w-full overflow-hidden bg-[#040d1d]">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-[#07162e]/90 px-2.5 py-1 font-mono text-xs font-bold text-[#f3d778] border border-[#d4af37]/30">
                    {product.modelCode}
                  </span>
                </div>
                <CardHeader>
                  <CardTitle className="group-hover:text-[#f3d778] transition-colors">
                    {product.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-slate-300 line-clamp-2">
                    {product.shortDescription}
                  </p>
                  <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-xs text-slate-300">
                    <span>Load: {product.maxLoad}</span>
                    <span>Speed: {product.maxSpeed}</span>
                  </div>
                  <Button asChild variant="secondary" size="sm" className="w-full">
                    <Link href={`/products/${product.slug}`}>
                      View Technical Specs
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <HeritageTimeline />

      {/* Core Services Overview */}
      <section className="border-b border-white/10 bg-[#07162e] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <Badge variant="gold">365-Day Engineering Support</Badge>
            <h2 className="mt-3 font-[family-name:var(--font-jakarta)] text-3xl font-bold text-white sm:text-4xl">
              Installation, Modernization &amp; 24/7 Maintenance
            </h2>
            <p className="mt-3 text-slate-300">
              Supported by 100+ skilled technicians and engineers across Dhaka, Khulna, Rajshahi, and Gopalganj.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => (
              <Card key={service.id} className="flex flex-col justify-between p-6 hover:border-[#d4af37]/40 transition-colors">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#d4af37]/15 text-[#f3d778]">
                    <Wrench className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-[family-name:var(--font-jakarta)] text-lg font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">{service.description}</p>
                </div>
                <Link
                  href="/services"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#f3d778] hover:underline"
                >
                  Learn more <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Global & Bangladesh Projects Preview */}
      <section className="border-b border-white/10 bg-[#040d1d] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <Badge variant="gold">Proven Track Record</Badge>
              <h2 className="mt-3 font-[family-name:var(--font-jakarta)] text-3xl font-bold text-white sm:text-4xl">
                Global &amp; Bangladesh Landmarks
              </h2>
            </div>
            <Button asChild variant="outline">
              <Link href="/projects">
                Explore All Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PROJECTS.slice(0, 3).map((project) => (
              <Card key={project.id} className="p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#f3d778]">
                    <Globe2 className="h-3.5 w-3.5" />
                    {project.location}, {project.country}
                  </span>
                  <Building2 className="h-4 w-4 text-slate-400" />
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-jakarta)] text-lg font-bold text-white">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-emerald-300">
                  {project.unitsOrLoad}
                </p>
                <p className="mt-3 text-sm text-slate-300">{project.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-r from-[#0d2347] via-[#133a6b] to-[#0d2347] py-16">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-8 px-4 text-center sm:px-6 lg:flex-row lg:text-left">
          <div>
            <h2 className="font-[family-name:var(--font-jakarta)] text-2xl font-bold text-white sm:text-3xl">
              Planning a High-Rise or Need a Free Condition Report?
            </h2>
            <p className="mt-2 text-slate-200">
              Speak directly with VTS engineers for shaft layout drawings, pricing, or 24/7 emergency service.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 shrink-0">
            <Button asChild size="lg">
              <Link href="/contact">Get Free Quote</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={`tel:${COMPANY_INFO.hotline}`}>
                <PhoneCall className="h-4 w-4" />
                {COMPANY_INFO.hotlineDisplay}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
