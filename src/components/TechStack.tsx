"use client";

import {
  Atom,
  Server,
  Database,
  ShoppingBag,
  Globe2,
  Search,
  Code2,
  Wind,
  Workflow,
} from "lucide-react";
import { RevealSingle } from "@/components/Reveal";

const stack = [
  {
    name: "React.js",
    icon: Atom,
    color: "bg-sky-100 text-sky-600 dark:bg-sky-500/15 dark:text-sky-300",
  },
  {
    name: "Next.js",
    icon: Code2,
    color: "bg-ink-900 text-white dark:bg-white dark:text-ink-900",
  },
  {
    name: "WordPress",
    icon: Globe2,
    color: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300",
  },
  {
    name: "Shopify",
    icon: ShoppingBag,
    color:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
  },
  {
    name: "MongoDB",
    icon: Database,
    color:
      "bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-300",
  },
  {
    name: "Express",
    icon: Workflow,
    color: "bg-zinc-100 text-ink-800 dark:bg-white/10 dark:text-ink-100",
  },
  {
    name: "Node.js",
    icon: Server,
    color: "bg-lime-100 text-ink-800 dark:bg-lime-500/15 dark:text-lime-300",
  },
  {
    name: "Tailwind CSS",
    icon: Wind,
    color: "bg-cyan-100 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300",
  },
  {
    name: "SEO Specialists",
    icon: Search,
    color:
      "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
  },
];

function Chip({ name, icon: Icon, color }: (typeof stack)[number]) {
  return (
    <div className="group flex shrink-0 items-center gap-3 rounded-2xl border border-ink-200/70 bg-white px-5 py-3.5 shadow-sm surface-transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-[0_10px_30px_-15px_rgba(16,185,129,0.35)] dark:border-white/10 dark:bg-white/5 dark:hover:border-emerald-400/50">
      <span
        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${color} transition-transform duration-300 group-hover:scale-110`}
      >
        <Icon className="h-4.5 w-4.5" />
      </span>
      <span className="text-sm font-medium text-ink-700 dark:text-ink-100">
        {name}
      </span>
    </div>
  );
}

export function TechStack() {
  const row = [...stack, ...stack];
  return (
    <section id="stack" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-2xl dark:opacity-25"
        style={{
          background:
            "radial-gradient(ellipse, rgba(16,185,129,0.45) 0%, rgba(45,212,191,0.3) 40%, transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <RevealSingle className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-3 py-1 text-xs font-medium text-teal-700 dark:border-teal-400/30 dark:bg-white/5 dark:text-teal-300">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
            Our stack
          </span>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl lg:text-6xl dark:text-white">
            The tools we <span className="grad-text italic">trust.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-ink-500 dark:text-ink-300">
            Battle-tested technologies, picked for the job — never for the hype.
          </p>
        </RevealSingle>
      </div>

      <div className="relative mt-14">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-cream-50 to-transparent dark:from-[#07090c]" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-cream-50 to-transparent dark:from-[#07090c]" />
        <div className="no-scrollbar overflow-hidden">
          <div className="marquee-track flex w-max gap-4 px-5">
            {row.map((s, i) => (
              <Chip key={`${s.name}-${i}`} {...s} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
