import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "bg-ink-900 text-white ring-ink-900 dark:bg-white dark:text-ink-900 dark:ring-white",
        soft: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/30",
        lime: "bg-lime-100 text-ink-800 ring-lime-300 dark:bg-lime-500/10 dark:text-lime-300 dark:ring-lime-500/30",
        outline:
          "bg-white text-ink-600 ring-ink-200 dark:bg-white/5 dark:text-ink-200 dark:ring-white/10",
        gradient:
          "bg-gradient-to-r from-emerald-500 via-teal-500 to-amber-400 text-white ring-white/30",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export function Badge({
  className,
  variant,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
