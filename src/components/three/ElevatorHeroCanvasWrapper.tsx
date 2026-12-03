"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const ElevatorHeroCanvas = dynamic(
  () => import("@/components/three/ElevatorHeroCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[380px] w-full items-center justify-center rounded-2xl border border-[#d4af37]/20 bg-[#0d2347]/40 sm:h-[460px] lg:h-[520px]">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[#d4af37] border-t-transparent" />
          <p className="mt-3 font-mono text-xs uppercase tracking-widest text-[#d4af37]">
            Initializing 3D Shaft...
          </p>
        </div>
      </div>
    ),
  }
);

export function ElevatorHeroCanvasWrapper() {
  return (
    <Suspense fallback={null}>
      <ElevatorHeroCanvas />
    </Suspense>
  );
}
