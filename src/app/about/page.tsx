import type { Metadata } from "next";
import Image from "next/image";
import { Building2, CheckCircle2, MapPin, ShieldCheck, Users } from "lucide-react";
import {
  COMPANY_INFO,
  CORE_VALUES,
  LEADERSHIP_TEAM,
  OFFICES,
  SEVEN_PRINCIPLES,
} from "@/data/company";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Vertical Transportation System (VTS), established in 2008 in Dhaka, Bangladesh—authorized distributor of German-heritage Kasper Elevator Co., Ltd.",
};

export default function AboutPage() {
  return (
    <div className="bg-blueprint min-h-screen py-16">
      <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
        {/* Intro */}
        <section className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-7">
            <Badge variant="gold">Established {COMPANY_INFO.foundedYear}</Badge>
            <h1 className="font-[family-name:var(--font-jakarta)] text-3xl font-extrabold text-white sm:text-5xl">
              Your Safety, <span className="text-[#f3d778]">Our Responsibility</span>
            </h1>
            <p className="text-base leading-relaxed text-slate-300">
              Vertical Transportation System (VTS) started its journey in 2008 and has grown into one
              of Bangladesh&apos;s most trusted providers of residential, commercial, hospital, and
              industrial vertical transportation solutions. As an authorized family-owned distributor
              of <strong className="text-white">Kasper Elevator Co., Ltd.</strong> (originally German
              Kasper Elevator, operating in 40+ countries), every unit we supply is 100% authentic and
              backed by manufacturer warranties.
            </p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 pt-2">
              <Card className="p-4">
                <p className="font-mono text-2xl font-bold text-[#f3d778]">100+</p>
                <p className="text-xs text-slate-300">Technical Engineers &amp; Technicians</p>
              </Card>
              <Card className="p-4">
                <p className="font-mono text-2xl font-bold text-[#f3d778]">15+</p>
                <p className="text-xs text-slate-300">Marketing &amp; Client Executives</p>
              </Card>
              <Card className="p-4">
                <p className="font-mono text-2xl font-bold text-[#f3d778]">5</p>
                <p className="text-xs text-slate-300">Offices Nationwide</p>
              </Card>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-[#d4af37]/30 bg-white p-2">
              <Image
                src="/assets/brand/cover.jpeg"
                alt="VTS Corporate Profile Cover"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover rounded-xl"
              />
            </div>
          </div>
        </section>

        {/* Core Values & 7 Principles */}
        <section className="grid gap-8 lg:grid-cols-2">
          <Card className="p-8">
            <div className="flex items-center gap-2 text-[#f3d778]">
              <ShieldCheck className="h-5 w-5" />
              <h2 className="font-[family-name:var(--font-jakarta)] text-2xl font-bold text-white">
                Our 5 Core Values
              </h2>
            </div>
            <div className="mt-6 space-y-4">
              {CORE_VALUES.map((val) => (
                <div key={val.title} className="rounded-xl border border-white/10 bg-[#07162e]/60 p-4">
                  <h3 className="font-semibold text-[#f3d778]">{val.title}</h3>
                  <p className="mt-1 text-sm text-slate-300">{val.description}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-8">
            <div className="flex items-center gap-2 text-[#f3d778]">
              <Building2 className="h-5 w-5" />
              <h2 className="font-[family-name:var(--font-jakarta)] text-2xl font-bold text-white">
                7 Principles — Customer Focus
              </h2>
            </div>
            <ul className="mt-6 space-y-3.5">
              {SEVEN_PRINCIPLES.map((principle, idx) => (
                <li key={principle} className="flex items-start gap-3 text-sm text-slate-200">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#d4af37]/20 font-mono text-xs font-bold text-[#f3d778]">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{principle}</span>
                </li>
              ))}
            </ul>
          </Card>
        </section>

        {/* Management & Technical Directory */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <Users className="h-6 w-6 text-[#d4af37]" />
            <h2 className="font-[family-name:var(--font-jakarta)] text-2xl font-bold text-white sm:text-3xl">
              Leadership &amp; Engineering Directory
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LEADERSHIP_TEAM.map((member) => (
              <Card key={member.name} className="p-5">
                <span className="inline-block rounded-md bg-white/10 px-2.5 py-0.5 font-mono text-[11px] text-[#f3d778]">
                  {member.department}
                </span>
                <h3 className="mt-3 font-[family-name:var(--font-jakarta)] text-base font-bold text-white">
                  {member.name}
                </h3>
                <p className="text-sm text-slate-300">{member.designation}</p>
                {member.experience && (
                  <p className="mt-2 font-mono text-xs text-emerald-300">
                    Experience: {member.experience}
                  </p>
                )}
              </Card>
            ))}
          </div>
        </section>

        {/* Offices */}
        <section className="space-y-6">
          <h2 className="font-[family-name:var(--font-jakarta)] text-2xl font-bold text-white sm:text-3xl">
            Offices &amp; Regional Presence
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {OFFICES.map((office) => (
              <Card key={office.name} className="p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#d4af37]">
                  <MapPin className="h-4 w-4" />
                  {office.type}
                </div>
                <h3 className="mt-2 text-lg font-bold text-white">{office.name}</h3>
                <p className="mt-1 text-sm text-slate-300">{office.address}</p>
              </Card>
            ))}
          </div>
          <Card className="p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-sm text-slate-200">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              <span>
                <strong>Financial Corresponding Bank:</strong> {COMPANY_INFO.bank.bankName} —{" "}
                {COMPANY_INFO.bank.branch}
              </span>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}
