import type { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import { Badge } from "@/components/ui/badge";
import { ProductsCatalogClient } from "@/components/products/ProductsCatalogClient";

export const metadata: Metadata = {
  title: "Elevator, Escalator & Power Catalog",
  description:
    "Explore Kasper Passenger, MRL, Panorama, Hospital Bed, Cargo, Car & Villa Elevators, Escalators, Moving Walks, Generators & ARD systems from VTS Bangladesh.",
};

export default function ProductsPage() {
  return (
    <section className="bg-blueprint min-h-screen py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3 mb-10">
          <Badge variant="gold">Official Product Synthesis</Badge>
          <h1 className="font-[family-name:var(--font-jakarta)] text-3xl font-extrabold text-white sm:text-5xl">
            Elevators, Escalators &amp; Power Systems
          </h1>
          <p className="text-slate-300">
            100% authentic factory-direct Kasper Elevator series and industrial backup power solutions, backed by manufacturer warranties and VTS engineering.
          </p>
        </div>

        <ProductsCatalogClient products={PRODUCTS} />
      </div>
    </section>
  );
}
