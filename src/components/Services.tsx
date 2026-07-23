import {
  Code2,
  Search,
  ShoppingBag,
  Server,
  Palette,
  Globe,
  ArrowUpRight,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";

const services = [
  {
    icon: Code2,
    title: "Web Development",
    desc: "Marketing sites and platforms on Next.js and WordPress — fast, accessible, SEO-ready.",
    gradient: "from-emerald-500 to-teal-500",
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
  },
  {
    icon: Search,
    title: "SEO Optimization",
    desc: "Technical audits, programmatic pages and Core Web Vitals tuning that move rankings.",
    gradient: "from-amber-400 to-orange-500",
    bg: "bg-amber-50 dark:bg-amber-500/10",
  },
  {
    icon: ShoppingBag,
    title: "E-commerce · Shopify",
    desc: "Headless Hydrogen storefronts and theme-level Shopify builds that convert.",
    gradient: "from-teal-400 to-cyan-500",
    bg: "bg-teal-50 dark:bg-teal-500/10",
  },
  {
    icon: Server,
    title: "Custom Web Apps · MERN",
    desc: "Dashboards, SaaS tools and internal platforms on MongoDB, Express, React & Node.",
    gradient: "from-emerald-400 to-lime-500",
    bg: "bg-lime-50 dark:bg-lime-500/10",
  },
  {
    icon: Globe,
    title: "WordPress Development",
    desc: "Custom WordPress and Elementor builds — CMS-driven sites that are easy to manage and scale.",
    gradient: "from-blue-500 to-indigo-500",
    bg: "bg-blue-50 dark:bg-blue-500/10",
  },
  {
    icon: Palette,
    title: "UI / UX Design",
    desc: "Design systems, Figma-to-code and product design that ships — not just looks.",
    gradient: "from-amber-400 to-emerald-500",
    bg: "bg-amber-50 dark:bg-amber-500/10",
  },
];

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <div data-reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-500/30 dark:bg-white/5 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              What we do
            </span>
          </div>
          <h2
            data-reveal
            className="mt-4 text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl lg:text-6xl dark:text-white"
          >
            Full-stack services for{" "}
            <span className="grad-text italic">modern brands.</span>
          </h2>
          <p
            data-reveal
            className="mt-5 text-lg text-ink-500 dark:text-ink-300"
          >
            We don't just ship pixels — we ship outcomes. Each engagement is led
            by a senior engineer with deep domain expertise.
          </p>
        </Reveal>

        <Reveal className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <article
                key={s.title}
                data-reveal
                className="animated-border animated-border-slow group relative flex flex-col overflow-hidden rounded-3xl border border-ink-200/70 bg-white p-7 shadow-sm surface-transition hover:-translate-y-2 hover:border-transparent hover:shadow-[0_30px_80px_-30px_rgba(16,185,129,0.4)] dark:border-white/10 dark:bg-white/5"
              >
                <span
                  aria-hidden
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${s.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                />
                <span
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${s.bg} ring-1 ring-ink-200/70 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 dark:ring-white/10`}
                >
                  <Icon className="h-6 w-6 text-ink-700 dark:text-ink-100" />
                </span>
                <h3 className="mt-6 text-lg font-semibold text-ink-800 dark:text-white">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500 dark:text-ink-300">
                  {s.desc}
                </p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-xs font-medium text-ink-400 transition-colors group-hover:text-emerald-600 dark:text-ink-400 dark:group-hover:text-emerald-400">
                    0{i + 1}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink-50 text-ink-400 transition-all group-hover:bg-emerald-500 group-hover:text-white dark:bg-white/5 dark:text-ink-300">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </article>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
