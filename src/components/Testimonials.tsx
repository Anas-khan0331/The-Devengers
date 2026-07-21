"use client";

import * as React from "react";
import { Quote, Star } from "lucide-react";
import { RevealSingle } from "@/components/Reveal";

const testimonials = [
  {
    quote:
      "Devengers shipped our Hydrogen storefront in six weeks and our mobile conversion tripled. The team felt senior from day one.",
    name: "Maya Okafor",
    role: "Head of Digital, Nova Apparel",
    initials: "MO",
    tint: "from-emerald-500 to-teal-500",
  },
  {
    quote:
      "We replaced three legacy tools with Atlas. MTTR dropped from 47 minutes to 9. The dashboard is a pleasure to use.",
    name: "Daniel Reeves",
    role: "VP Engineering, Atlas Ops",
    initials: "DR",
    tint: "from-teal-400 to-emerald-500",
  },
  {
    quote:
      "12,000 indexed pages in 90 days and a 340% organic traffic bump. They think in systems, not just tickets.",
    name: "Priya Shah",
    role: "Growth Lead, Lumina Travel",
    initials: "PS",
    tint: "from-amber-400 to-emerald-500",
  },
];

export function Testimonials() {
  const [idx, setIdx] = React.useState(0);
  React.useEffect(() => {
    const id = setInterval(
      () => setIdx((i) => (i + 1) % testimonials.length),
      5500,
    );
    return () => clearInterval(id);
  }, []);

  const t = testimonials[idx];

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-2xl dark:opacity-25"
        style={{
          background:
            "radial-gradient(circle, rgba(251,191,36,0.35) 0%, rgba(45,212,191,0.3) 50%, transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <RevealSingle className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white px-3 py-1 text-xs font-medium text-amber-700 dark:border-amber-400/30 dark:bg-white/5 dark:text-amber-300">
            <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
            Kind words
          </span>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl lg:text-6xl dark:text-white">
            Trusted by{" "}
            <span className="grad-text italic">ambitious teams.</span>
          </h2>
        </RevealSingle>

        <div className="relative mx-auto mt-14 max-w-3xl">
          <figure className="relative overflow-hidden rounded-3xl border border-ink-200/70 bg-white p-8 shadow-[0_30px_80px_-40px_rgba(16,185,129,0.3)] surface-transition sm:p-12 dark:border-white/10 dark:bg-white/5 dark:shadow-[0_30px_80px_-40px_rgba(16,185,129,0.2)]">
            <div
              aria-hidden
              className={`absolute -right-20 -top-20 h-60 w-60 rounded-full bg-gradient-to-br ${t.tint} opacity-30 blur-2xl transition-all duration-700`}
            />
            <Quote className="absolute right-8 top-8 h-12 w-12 text-ink-100 dark:text-white/10" />
            <div className="relative">
              <div className="flex gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-6 text-xl font-medium leading-relaxed text-ink-800 sm:text-2xl dark:text-white">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br ${t.tint} text-sm font-semibold text-white shadow-md ring-4 ring-white dark:ring-ink-900`}
                >
                  {t.initials}
                </span>
                <div>
                  <div className="text-sm font-semibold text-ink-800 dark:text-white">
                    {t.name}
                  </div>
                  <div className="text-sm text-ink-500 dark:text-ink-300">
                    {t.role}
                  </div>
                </div>
              </figcaption>
            </div>
          </figure>

          <div className="mt-6 flex items-center justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                aria-label={`Testimonial ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-500 ${
                  i === idx
                    ? "w-10 bg-gradient-to-r from-emerald-500 to-teal-500"
                    : "bg-ink-300 hover:bg-ink-400 dark:bg-white/15 dark:hover:bg-white/30"
                } ${i === idx ? "" : "w-2"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
