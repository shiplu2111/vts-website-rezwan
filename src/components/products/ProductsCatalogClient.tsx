"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Search } from "lucide-react";
import type { Product, ProductCategory } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const CATEGORIES: { value: "all" | ProductCategory; label: string }[] = [
  { value: "all", label: "All Solutions" },
  { value: "passenger-elevator", label: "Passenger" },
  { value: "panorama-elevator", label: "Panorama" },
  { value: "hospital-elevator", label: "Hospital Bed" },
  { value: "cargo-elevator", label: "Freight / Cargo" },
  { value: "car-elevator", label: "Car Lift" },
  { value: "villa-elevator", label: "Villa Lift" },
  { value: "escalator", label: "Escalators & Walks" },
  { value: "power-generator", label: "Generators & ARD" },
];

export function ProductsCatalogClient({ products }: { products: Product[] }) {
  const [selectedCategory, setSelectedCategory] = useState<"all" | ProductCategory>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const catMatch = selectedCategory === "all" || p.category === selectedCategory;
      const textMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.modelCode.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [products, selectedCategory, query]);

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0d2347]/60 p-4 backdrop-blur-md lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setSelectedCategory(cat.value)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === cat.value
                  ? "bg-[#d4af37] text-[#07162e]"
                  : "bg-[#07162e]/70 text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search model (e.g. KA-PGL)..."
            aria-label="Search products"
            className="pl-9"
          />
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#0d2347]/40 p-12 text-center text-slate-300">
          No matching products found. Try clearing your filter or search query.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <motion.div
              key={product.slug}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <Card className="group flex h-full flex-col overflow-hidden hover:border-[#d4af37]/50 transition-colors">
                <div className="relative h-56 w-full bg-[#040d1d]">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-md border border-[#d4af37]/30 bg-[#07162e]/90 px-2.5 py-1 font-mono text-xs font-bold text-[#f3d778]">
                    {product.modelCode}
                  </span>
                </div>
                <CardHeader>
                  <CardTitle className="group-hover:text-[#f3d778] transition-colors">
                    {product.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col justify-between space-y-4">
                  <p className="text-sm text-slate-300">{product.shortDescription}</p>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-xs text-slate-300">
                      <span>Load: {product.maxLoad}</span>
                      <span>Speed: {product.maxSpeed}</span>
                    </div>
                    <Button asChild variant="secondary" size="sm" className="w-full">
                      <Link href={`/products/${product.slug}`}>
                        Full Specifications
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
