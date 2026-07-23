"use client";

import * as React from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Reveal } from "@/components/Reveal";
import { ProjectCard } from "@/components/ProjectCard";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects, type ProjectCategory } from "@/lib/data/projects";

const tabs: { value: ProjectCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "web", label: "Web Dev" },
  { value: "ecommerce", label: "E-commerce" },
  // { value: "seo", label: "SEO" },
  // { value: "mern", label: "MERN Stack" },
  { value: "wordpress", label: "WordPress" },
  { value: "shopify", label: "Shopify" },
];

export function Projects({ limit }: { limit?: number } = {}) {
  const [tab, setTab] = React.useState<ProjectCategory | "all">("all");
  const isLimited = typeof limit === "number";
  const allFiltered =
    tab === "all" ? projects : projects.filter((p) => p.category === tab);
  const filtered = isLimited ? allFiltered.slice(0, limit!) : allFiltered;

  return (
    <section id="projects" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -z-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full opacity-35 blur-2xl dark:opacity-20"
        style={{
          background:
            "radial-gradient(ellipse, rgba(251,191,36,0.4) 0%, rgba(16,185,129,0.25) 50%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span
              data-reveal
              className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-gradient-to-r from-amber-50 to-emerald-50 px-3 py-1 text-xs font-medium text-amber-700 dark:border-amber-500/30 dark:from-amber-500/10 dark:to-emerald-500/10 dark:text-amber-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              Selected work
            </span>
            <h2
              data-reveal
              className="mt-4 text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl lg:text-6xl dark:text-white"
            >
              Our <span className="grad-text italic">projects.</span>
            </h2>
            <p
              data-reveal
              className="mt-4 max-w-xl text-lg text-ink-500 dark:text-ink-300"
            >
              A handful of recent builds across industries — from{" "}
              <span className="font-medium text-ink-700 dark:text-ink-100">
                headless commerce
              </span>{" "}
              to{" "}
              <span className="font-medium text-ink-700 dark:text-ink-100">
                internal SaaS
              </span>
              .
            </p>
          </div>
        </Reveal>

        <Tabs
          value={tab}
          onValueChange={(v) => setTab(v as ProjectCategory | "all")}
          className="mt-8 sm:mt-10"
        >
          {/* Mobile: scroll wrapper with edge fades */}
          <div className="relative -mx-5 px-5 sm:-mx-0 sm:px-0">
            {/* Left edge fade (mobile only) */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-cream-50 to-transparent sm:hidden dark:from-[#07090c]"
            />
            {/* Right edge fade (mobile only) */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-cream-50 to-transparent sm:hidden dark:from-[#07090c]"
            />
            <TabsList>
              {tabs.map((t) => (
                <TabsTrigger key={t.value} value={t.value}>
                  {t.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {tabs.map((t) => (
            <TabsContent key={t.value} value={t.value} className="mt-8">
              <Reveal
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                stagger={0.1}
              >
                {(t.value === "all"
                  ? projects
                  : projects.filter((p) => p.category === t.value)
                )
                  .slice(0, isLimited ? limit : undefined)
                  .map((p) => (
                    <div key={p.slug} data-reveal>
                      <ProjectCard project={p} />
                    </div>
                  ))}
              </Reveal>
              {filtered.length === 0 && (
                <p className="py-16 text-center text-ink-400">
                  No projects in this category yet.
                </p>
              )}
            </TabsContent>
          ))}
        </Tabs>

        {isLimited && (
          <div className="mt-12 flex justify-center" data-reveal>
            <Link
              href="/all-projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-emerald-500/25 transition-all hover:from-emerald-600 hover:to-teal-700 hover:shadow-xl hover:shadow-emerald-500/40 dark:from-emerald-500 dark:to-teal-600 dark:hover:from-emerald-400 dark:hover:to-teal-500"
            >
              Show More Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
