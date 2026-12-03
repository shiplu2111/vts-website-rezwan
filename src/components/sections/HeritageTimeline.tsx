"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Badge } from "@/components/ui/badge";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MILESTONES = [
  {
    year: "1945",
    title: "Kasper Founded in Germany",
    detail: "Alois Kasper GmbH established in Germany, pioneering external rotor traction & 10-ton cargo lifts.",
  },
  {
    year: "1997",
    title: "Machine Roomless Pioneer",
    detail: "Unveiled self-developed MRL elevator technology at Interlift Augsburg, Germany.",
  },
  {
    year: "2004",
    title: "Sino-German Joint Venture",
    detail: "100,000 m² manufacturing base in Yancheng with 10,000+ units annual output capacity.",
  },
  {
    year: "2008",
    title: "VTS Established in Bangladesh",
    detail: "Vertical Transportation System launches in Dhaka to deliver turnkey elevator & power solutions.",
  },
  {
    year: "2017–2025",
    title: "118m Test Tower & Global Exports",
    detail: "7.0 m/s high-speed license, CE/TUV/CNAS accreditation, and exports across 40+ countries.",
  },
];

export function HeritageTimeline() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".milestone-card", {
        y: 28,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="border-b border-white/10 bg-[#040d1d] py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-5 lg:col-span-5">
          <Badge variant="gold">80 Years of Engineering</Badge>
          <h2 className="font-[family-name:var(--font-jakarta)] text-3xl font-bold text-white sm:text-4xl">
            German Heritage Meets{" "}
            <span className="text-[#f3d778]">High-Speed Precision</span>
          </h2>
          <p className="text-slate-300 leading-relaxed">
            Every Kasper elevator supplied by VTS undergoes rigorous testing on a{" "}
            <strong className="text-white">118-meter test tower</strong> with 6 test shafts and
            national CNAS laboratory certification.
          </p>

          <div className="overflow-hidden rounded-2xl border border-[#d4af37]/30 bg-[#07162e]">
            <video
              controls
              muted
              playsInline
              preload="metadata"
              poster="/assets/images/image1.jpeg"
              className="aspect-video w-full object-cover"
            >
              <source src="/assets/videos/vidoe2.mp4" type="video/mp4" />
            </video>
            <div className="px-4 py-2.5 text-xs text-slate-400">
              Factory Production Line &amp; High-Speed Test Tower Showcase
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          {MILESTONES.map((item) => (
            <div
              key={item.year}
              className="milestone-card flex gap-5 rounded-2xl border border-white/10 bg-[#0d2347]/60 p-5 transition-colors hover:border-[#d4af37]/40"
            >
              <div className="shrink-0">
                <span className="inline-block rounded-lg bg-[#d4af37]/15 px-3 py-1.5 font-mono text-sm font-bold text-[#f3d778]">
                  {item.year}
                </span>
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-jakarta)] text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-slate-300">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
