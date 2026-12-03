"use client";

import { useState } from "react";
import { Building2, Globe2 } from "lucide-react";
import type { ProjectItem } from "@/types";
import { Card } from "@/components/ui/card";

const REGIONS = ["All", "Bangladesh", "Europe", "Asia", "Middle East"] as const;

export function ProjectsFilterClient({ projects }: { projects: ProjectItem[] }) {
  const [region, setRegion] = useState<(typeof REGIONS)[number]>("All");

  const filtered =
    region === "All" ? projects : projects.filter((p) => p.region === region);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {REGIONS.map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRegion(r)}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              region === r
                ? "bg-[#d4af37] text-[#07162e]"
                : "border border-white/10 bg-[#0d2347]/70 text-slate-300 hover:bg-white/10 hover:text-white"
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <Card key={project.id} className="p-6 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#f3d778]">
                  <Globe2 className="h-3.5 w-3.5" />
                  {project.location}, {project.country}
                </span>
                <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] text-slate-300">
                  {project.category}
                </span>
              </div>
              <h2 className="mt-3 font-[family-name:var(--font-jakarta)] text-xl font-bold text-white">
                {project.title}
              </h2>
              <p className="mt-2 text-sm text-slate-300">{project.description}</p>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-3">
              <span className="font-mono text-xs font-semibold text-emerald-300">
                {project.unitsOrLoad}
              </span>
              <Building2 className="h-4 w-4 text-slate-400" />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
