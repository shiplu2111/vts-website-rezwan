import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, PhoneCall } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { COMPANY_INFO } from "@/data/company";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: `${product.modelCode} — ${product.name}`,
    description: product.shortDescription,
    openGraph: {
      title: `${product.modelCode} | ${product.name}`,
      description: product.description,
      images: [product.images[0]],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.modelCode} ${product.name}`,
    description: product.description,
    brand: { "@type": "Brand", name: "Kasper Elevator / VTS" },
  };

  return (
    <section className="bg-blueprint min-h-screen py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#f3d778] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All Products
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          {/* Images / Technical Catalog Spreads */}
          <div className="space-y-4 lg:col-span-6">
            {product.images.map((img, i) => (
              <div
                key={img}
                className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-[#d4af37]/30 bg-[#040d1d]"
              >
                <Image
                  src={img}
                  alt={`${product.name} Technical Sheet ${i + 1}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-2"
                  priority={i === 0}
                />
              </div>
            ))}
          </div>

          {/* Specs & Features */}
          <div className="space-y-6 lg:col-span-6">
            <Badge variant="gold" className="font-mono">
              Model: {product.modelCode}
            </Badge>
            <h1 className="font-[family-name:var(--font-jakarta)] text-3xl font-extrabold text-white sm:text-4xl">
              {product.name}
            </h1>
            <p className="text-base leading-relaxed text-slate-300">
              {product.description}
            </p>

            {/* Quick Highlight Matrix */}
            <div className="grid grid-cols-3 gap-3">
              <Card className="p-4">
                <p className="text-xs text-slate-400">Max Load</p>
                <p className="mt-1 font-mono text-sm font-bold text-[#f3d778]">
                  {product.maxLoad}
                </p>
              </Card>
              <Card className="p-4">
                <p className="text-xs text-slate-400">Max Speed</p>
                <p className="mt-1 font-mono text-sm font-bold text-[#f3d778]">
                  {product.maxSpeed}
                </p>
              </Card>
              <Card className="p-4">
                <p className="text-xs text-slate-400">Drive</p>
                <p className="mt-1 font-mono text-xs font-semibold text-white">
                  {product.driveSystem}
                </p>
              </Card>
            </div>

            {/* Key Engineering Features */}
            <Card className="p-6">
              <h2 className="font-[family-name:var(--font-jakarta)] text-lg font-bold text-white">
                Key Engineering Features
              </h2>
              <ul className="mt-4 space-y-2.5">
                {product.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    {feat}
                  </li>
                ))}
              </ul>
            </Card>

            {/* Specification Table */}
            <Card className="overflow-hidden">
              <div className="border-b border-white/10 px-6 py-4">
                <h2 className="font-[family-name:var(--font-jakarta)] text-lg font-bold text-white">
                  Technical Specifications
                </h2>
              </div>
              <div className="divide-y divide-white/10">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between gap-4 px-6 py-3 text-sm"
                  >
                    <span className="text-slate-400">{spec.label}</span>
                    <span className="font-mono font-medium text-white text-right">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            <div className="flex flex-wrap gap-4 pt-2">
              <Button asChild size="lg">
                <Link href={`/contact?product=${encodeURIComponent(product.modelCode)}`}>
                  Request Shaft Layout &amp; Quote
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={`tel:${COMPANY_INFO.hotline}`}>
                  <PhoneCall className="h-4 w-4" />
                  Consult Engineer
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
