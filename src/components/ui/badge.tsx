import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wide transition-colors",
  {
    variants: {
      variant: {
        gold: "border-[#d4af37]/40 bg-[#d4af37]/15 text-[#f3d778]",
        navy: "border-white/15 bg-[#0d2347] text-slate-200",
        emerald: "border-emerald-400/30 bg-emerald-500/15 text-emerald-300",
        danger: "border-rose-400/30 bg-rose-500/15 text-rose-300",
      },
    },
    defaultVariants: {
      variant: "gold",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
