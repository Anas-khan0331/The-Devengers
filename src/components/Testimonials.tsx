"use client";

import * as React from "react";
import { Quote, Star } from "lucide-react";
import { RevealSingle } from "@/components/Reveal";
import { projects } from "@/lib/data/projects";

const tints = [
  "from-emerald-500 to-teal-500",
  "from-teal-400 to-emerald-500",
  "from-amber-400 to-emerald-500",
  "from-emerald-400 to-lime-500",
  "from-teal-500 to-cyan-500",
];

const testimonials = projects
  .filter((p) => p.testimonial)
  .map((p, i) => ({
    quote: p.testimonial!.quote,
    name: p.testimonial!.name,
    role: p.testimonial!.role,
    initials: p
      .testimonial!.name.split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase(),
    tint: tints[i % tints.length],
  }));

function TestimonialCard({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <figure className="relative flex w-[300px] shrink-0 flex-col overflow-hidden rounded-3xl border border-ink-200/70 bg-white p-6 shadow-[0_30px_80px_-40px_rgba(16,185,129,0.3)] surface-transition sm:w-[340px] sm:p-7 dark:border-white/10 dark:bg-white/5 dark:shadow-[0_30px_80px_-40px_rgba(16,185,129,0.2)]">
      <div
        aria-hidden
        className={`absolute -right-14 -top-14 h-40 w-40 rounded-full bg-gradient-to-br ${t.tint} opacity-25 blur-2xl`}
      />
      <Quote className="absolute right-5 top-5 h-8 w-8 text-ink-100 dark:text-white/10" />
      <div className="relative flex-1">
        <div className="flex gap-0.5 text-amber-400">
          {Array.from({ length: 5 }).map((_, si) => (
            <Star key={si} className="h-3.5 w-3.5 fill-current" />
          ))}
        </div>
        <blockquote className="mt-4 text-sm font-medium leading-relaxed text-ink-800 sm:text-base dark:text-white">
          "{t.quote}"
        </blockquote>
        <figcaption className="mt-6 flex items-center gap-3">
          <span
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${t.tint} text-xs font-semibold text-white shadow-md ring-4 ring-white dark:ring-ink-900`}
          >
            {t.initials}
          </span>
          <div>
            <div className="text-sm font-semibold text-ink-800 dark:text-white">
              {t.name}
            </div>
            <div className="text-xs text-ink-500 dark:text-ink-300">
              {t.role}
            </div>
          </div>
        </figcaption>
      </div>
    </figure>
  );
}

export function Testimonials() {
  const track = [...testimonials, ...testimonials];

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
      </div>

      <div className="marquee-pause-hover relative mt-14">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-cream-50 to-transparent sm:w-32 dark:from-[#07090c]" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-cream-50 to-transparent sm:w-32 dark:from-[#07090c]" />
        <div className="no-scrollbar overflow-hidden">
          <div className="marquee-track-slow flex w-max gap-5 px-5">
            {track.map((t, i) => (
              <TestimonialCard key={i} t={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
