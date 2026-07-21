import * as React from "react";
import {
  Atom,
  ShoppingBag,
  Code2,
  Globe2,
  Search,
  Server,
} from "lucide-react";
import type { Project } from "@/lib/data/projects";

const map: Record<Project["stackIcon"], { label: string; icon: React.ElementType; bg: string; fg: string }> = {
  react:    { label: "React",     icon: Atom,        bg: "bg-sky-100",   fg: "text-sky-600" },
  nextjs:   { label: "Next.js",   icon: Code2,       bg: "bg-ink-800",   fg: "text-white" },
  shopify:  { label: "Shopify",   icon: ShoppingBag, bg: "bg-emerald-100", fg: "text-emerald-700" },
  wordpress:{ label: "WordPress", icon: Globe2,      bg: "bg-blue-100",  fg: "text-blue-700" },
  node:     { label: "Node.js",   icon: Server,      bg: "bg-lime-100",  fg: "text-ink-800" },
  seo:      { label: "SEO",       icon: Search,      bg: "bg-amber-100", fg: "text-amber-700" },
};

export function StackIconBadge({
  icon,
  size = "md",
}: {
  icon: Project["stackIcon"];
  size?: "sm" | "md";
}) {
  const info = map[icon];
  const Icon = info.icon;
  const dim = size === "sm" ? "h-7 w-7" : "h-9 w-9";
  const ico = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";
  return (
    <span
      title={info.label}
      className={`inline-flex items-center justify-center rounded-full ${dim} ${info.bg} ${info.fg} ring-2 ring-white shadow-sm`}
    >
      <Icon className={ico} />
    </span>
  );
}

export function StackLabel({ icon }: { icon: Project["stackIcon"] }) {
  return <span className="text-xs font-medium">{map[icon].label}</span>;
}
