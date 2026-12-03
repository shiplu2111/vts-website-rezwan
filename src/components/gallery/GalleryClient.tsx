"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Maximize2, PlayCircle, X } from "lucide-react";
import type { GalleryImage, GalleryVideo } from "@/data/gallery";
import { Card } from "@/components/ui/card";

const CATEGORIES = [
  "All",
  "Catalog & Cabins",
  "COP / LOP & Displays",
  "Technical Layouts",
  "Brand",
] as const;

export function GalleryClient({
  images,
  videos,
}: {
  images: GalleryImage[];
  videos: GalleryVideo[];
}) {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filteredImages =
    category === "All"
      ? images
      : images.filter((img) => img.category === category);

  const openModal = (img: GalleryImage) => {
    setSelectedImage(img);
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close();
    setSelectedImage(null);
  };

  return (
    <div className="space-y-14">
      {/* Videos Section */}
      <section className="space-y-5">
        <div className="flex items-center gap-2 text-[#f3d778]">
          <PlayCircle className="h-5 w-5" />
          <h2 className="font-[family-name:var(--font-jakarta)] text-2xl font-bold text-white">
            Product &amp; Factory Videos
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {videos.map((vid) => (
            <Card key={vid.id} className="overflow-hidden">
              <video
                controls
                muted
                playsInline
                preload="metadata"
                poster={vid.poster}
                className="aspect-video w-full bg-black object-cover"
              >
                <source src={vid.src} type="video/mp4" />
              </video>
              <div className="p-4">
                <h3 className="font-semibold text-white">{vid.title}</h3>
                <p className="mt-1 text-xs text-slate-400">{vid.subtitle}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Photo Catalog Section */}
      <section className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-[family-name:var(--font-jakarta)] text-2xl font-bold text-white">
            Technical Catalog &amp; Cabin Gallery ({filteredImages.length})
          </h2>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  category === cat
                    ? "bg-[#d4af37] text-[#07162e]"
                    : "border border-white/10 bg-[#0d2347]/70 text-slate-300 hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredImages.map((img) => (
            <button
              key={img.id}
              type="button"
              onClick={() => openModal(img)}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-[#040d1d] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
            >
              <Image
                src={img.src}
                alt={img.title}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#07162e]/90 via-transparent to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="text-xs font-medium text-white line-clamp-1">
                  {img.title}
                </span>
                <Maximize2 className="h-4 w-4 shrink-0 text-[#f3d778]" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Native Accessible <dialog> Lightbox */}
      <dialog
        ref={dialogRef}
        aria-labelledby="lightbox-title"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
        className="m-auto max-h-[90vh] w-[92vw] max-w-5xl rounded-2xl border border-[#d4af37]/40 bg-[#07162e] p-4 text-white shadow-2xl"
      >
        {selectedImage && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h1 id="lightbox-title" className="text-base font-bold text-white">
                  {selectedImage.title}
                </h1>
                <p className="text-xs text-[#d4af37]">{selectedImage.category}</p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close image preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 hover:bg-white/15 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="relative h-[70vh] w-full overflow-hidden rounded-xl bg-[#040d1d]">
              <Image
                src={selectedImage.src}
                alt={selectedImage.title}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
