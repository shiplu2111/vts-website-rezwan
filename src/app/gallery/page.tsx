import type { Metadata } from "next";
import { GALLERY_IMAGES, GALLERY_VIDEOS } from "@/data/gallery";
import { Badge } from "@/components/ui/badge";
import { GalleryClient } from "@/components/gallery/GalleryClient";

export const metadata: Metadata = {
  title: "Media & Catalog Gallery",
  description:
    "Browse high-resolution Kasper elevator cabin designs, COP/LOP interfaces, shaft layout drawings, and VTS factory/engineering videos.",
};

export default function GalleryPage() {
  return (
    <section className="bg-blueprint min-h-screen py-16">
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <Badge variant="gold">Visual &amp; Technical Archive</Badge>
          <h1 className="font-[family-name:var(--font-jakarta)] text-3xl font-extrabold text-white sm:text-5xl">
            Product Gallery &amp; Videos
          </h1>
          <p className="text-slate-300">
            Explore authentic cabin finishes, Man-Machine Interface (COP/LOP) panels, CAD shaft
            drawings, and manufacturing showcase videos.
          </p>
        </div>

        <GalleryClient images={GALLERY_IMAGES} videos={GALLERY_VIDEOS} />
      </div>
    </section>
  );
}
