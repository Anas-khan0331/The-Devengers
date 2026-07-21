import * as React from "react";
import Link, { type LinkProps } from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-200 disabled:opacity-50 dark:focus-visible:ring-emerald-500/30",
  {
    variants: {
      variant: {
        primary:
          "bg-ink-900 text-white hover:bg-ink-700 active:scale-[0.98] shadow-[0_10px_30px_-10px_rgba(8,12,14,0.5)] dark:bg-white dark:text-ink-900 dark:hover:bg-ink-100",
        accent:
          "relative bg-gradient-to-r from-emerald-500 via-teal-500 to-amber-400 text-white hover:brightness-110 active:scale-[0.98] shadow-[0_14px_40px_-12px_rgba(16,185,129,0.6)]",
        ghost:
          "bg-white text-ink-800 ring-1 ring-ink-200 hover:ring-emerald-400 hover:shadow-[0_10px_30px_-15px_rgba(16,185,129,0.35)] dark:bg-white/5 dark:text-ink-100 dark:ring-white/10 dark:hover:bg-white/10 dark:hover:ring-emerald-400",
        link: "text-ink-700 hover:text-emerald-600 underline-offset-4 hover:underline dark:text-ink-200 dark:hover:text-emerald-400",
      },
      size: {
        sm: "px-4 py-2 text-sm",
        md: "px-5 py-2.5 text-sm",
        lg: "px-7 py-3.5 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  ),
);
Button.displayName = "Button";

export function ButtonLink({
  className,
  variant,
  size,
  ...props
}: Omit<LinkProps, "href"> & { href: LinkProps["href"] } & Omit<
    React.AnchorHTMLAttributes<HTMLAnchorElement>,
    "href"
  > &
  VariantProps<typeof buttonVariants>) {
  return (
    <Link
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
