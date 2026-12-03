import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="bg-blueprint flex min-h-[75vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-sm uppercase tracking-widest text-[#d4af37]">
        Floor Not Found — 404
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-jakarta)] text-4xl font-bold text-white sm:text-5xl">
        Page Unavailable
      </h1>
      <p className="mt-4 max-w-md text-slate-300">
        The requested vertical transportation page or specification sheet could not be located.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">
          <ArrowLeft className="h-4 w-4" />
          Return to Ground Floor (Home)
        </Link>
      </Button>
    </section>
  );
}
