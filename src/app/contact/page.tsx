import type { Metadata } from "next";
import { Clock, Mail, MapPin, PhoneCall } from "lucide-react";
import { COMPANY_INFO, OFFICES } from "@/data/company";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ContactFormsClient } from "@/components/forms/ContactFormsClient";

export const metadata: Metadata = {
  title: "Contact & Request Quote",
  description:
    "Request a free elevator quote, modernization condition report, or log a 24/7 emergency maintenance ticket with Vertical Transportation System (VTS) Bangladesh.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string; product?: string }>;
}) {
  const params = await searchParams;
  const defaultTab = params.tab === "service" ? "service" : "quote";
  const defaultProduct = params.product || "Passenger Elevator (KA-PGL)";

  return (
    <section className="bg-blueprint min-h-screen py-16">
      <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <Badge variant="gold">12-Hour Response SLA</Badge>
          <h1 className="font-[family-name:var(--font-jakarta)] text-3xl font-extrabold text-white sm:text-5xl">
            Get a Quote or <span className="text-[#f3d778]">24/7 Support</span>
          </h1>
          <p className="text-slate-300">
            Submit your building requirements for a tailored Kasper elevator proposal, or log an
            urgent service request for immediate engineering dispatch.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactFormsClient
              defaultTab={defaultTab}
              defaultProduct={defaultProduct}
            />
          </div>

          <div className="space-y-5 lg:col-span-5">
            <Card className="border-[#d4af37]/30 p-6 space-y-4">
              <h2 className="font-[family-name:var(--font-jakarta)] text-xl font-bold text-white">
                Direct Hotline &amp; Communication
              </h2>
              <div className="space-y-3 text-sm">
                <a
                  href={`tel:${COMPANY_INFO.hotline}`}
                  className="flex items-center gap-3 font-mono text-lg font-bold text-[#f3d778] hover:underline"
                >
                  <PhoneCall className="h-5 w-5" />
                  {COMPANY_INFO.hotline}
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-center gap-3 text-slate-200 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#d4af37]" />
                  {COMPANY_INFO.email}
                </a>
                <div className="flex items-start gap-3 text-slate-300">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                  <span className="text-xs leading-relaxed">
                    {COMPANY_INFO.supportHours}
                  </span>
                </div>
              </div>
            </Card>

            <Card className="p-6 space-y-4">
              <h2 className="font-[family-name:var(--font-jakarta)] text-lg font-bold text-white">
                Dhaka &amp; Branch Offices
              </h2>
              <div className="space-y-3">
                {OFFICES.map((office) => (
                  <div key={office.name} className="flex items-start gap-2.5 text-sm">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37]" />
                    <div>
                      <p className="font-semibold text-white">{office.name}</p>
                      <p className="text-xs text-slate-400">{office.address}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
