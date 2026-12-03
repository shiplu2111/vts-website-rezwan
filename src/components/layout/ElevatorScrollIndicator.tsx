"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FLOORS = ["G", "L1", "L2", "L3", "L4", "TOP"];

export function ElevatorScrollIndicator() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeFloor, setActiveFloor] = useState(0);
  const [progress, setProgress] = useState(0);

  useGSAP(
    () => {
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const p = self.progress;
          setProgress(p);
          const idx = Math.min(
            FLOORS.length - 1,
            Math.floor(p * FLOORS.length)
          );
          setActiveFloor(idx);
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <aside
      ref={containerRef}
      aria-label="Elevator floor scroll progress"
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-2xl border border-[#d4af37]/30 bg-[#07162e]/85 px-2.5 py-3 backdrop-blur-md xl:flex"
    >
      <span className="font-mono text-[10px] font-bold tracking-widest text-[#d4af37]">
        {FLOORS[activeFloor]}
      </span>
      <div className="relative h-36 w-1 overflow-hidden rounded-full bg-white/10">
        <div
          className="w-full rounded-full bg-gradient-to-b from-[#f3d778] to-[#d4af37] transition-[height] duration-150"
          style={{ height: `${Math.max(8, progress * 100)}%` }}
        />
      </div>
      <span className="font-mono text-[9px] text-slate-400">
        {Math.round(progress * 100)}%
      </span>
    </aside>
  );
}
