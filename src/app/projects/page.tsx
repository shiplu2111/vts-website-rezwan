import type { Metadata } from "next";
import { PROJECTS } from "@/data/services";
import { Badge } from "@/components/ui/badge";
import { ProjectsFilterClient } from "@/components/projects/ProjectsFilterClient";

export const metadata: Metadata = {
  title: "Projects — Global & Bangladesh Installations",
  description:
    "Explore landmark Kasper & VTS installations across Frankfurt Airport, Heidelberg Hospital, Seoul Metro, Abu Dhabi, and Dhaka, Bangladesh.",
};

export default function ProjectsPage() {
  return (
    <section className="bg-blueprint min-h-screen py-16">
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <Badge variant="gold">40+ Countries Worldwide</Badge>
          <h1 className="font-[family-name:var(--font-jakarta)] text-3xl font-extrabold text-white sm:text-5xl">
            Landmark Installations
          </h1>
          <p className="text-slate-300">
            From major international airports, hospitals, and metro networks to high-rise residential
            and commercial towers across Bangladesh.
          </p>
        </div>

        <ProjectsFilterClient projects={PROJECTS} />
      </div>
    </section>
  );
}
