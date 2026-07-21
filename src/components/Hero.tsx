"use client";

import * as React from "react";
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight, Play, Star } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

export function Hero() {
  const root = React.useRef<HTMLDivElement>(null);
  const titleRef = React.useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      if (!root.current) return;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        "[data-hero-chip]",
        { opacity: 0, y: 16, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7 },
      )
        .fromTo(
          titleRef.current?.querySelectorAll(".word") ?? [],
          { opacity: 0, y: 60, rotateX: -40 },
          { opacity: 1, y: 0, rotateX: 0, duration: 1, stagger: 0.09 },
          "-=0.4",
        )
        .fromTo(
          "[data-hero-sub]",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7 },
          "-=0.4",
        )
        .fromTo(
          "[data-hero-cta]",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 },
          "-=0.3",
        )
        .fromTo(
          "[data-hero-card]",
          { opacity: 0, y: 60, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 1 },
          "-=0.4",
        )
        .fromTo(
          "[data-hero-meta]",
          { opacity: 0 },
          { opacity: 1, duration: 0.8 },
          "-=0.3",
        );
    },
    { scope: root },
  );

  const headline = [
    { w: "We", accent: false },
    { w: "craft", accent: false },
    { w: "digital", accent: true },
    { w: "experiences", accent: true },
    { w: "that", accent: false },
    { w: "convert.", accent: false },
  ];

  return (
    <section
      ref={root}
      className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-2xl dark:opacity-25"
        style={{
          background:
            "radial-gradient(circle, rgba(16,185,129,0.7) 0%, rgba(45,212,191,0.5) 40%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <div data-hero-chip className="inline-flex opacity-0">
            <div className="relative inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-1.5 text-xs font-medium text-ink-700 shadow-sm dark:border-emerald-500/30 dark:bg-white/5 dark:text-ink-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Booking Q1 2026 projects
              <span className="h-3 w-px bg-ink-200 dark:bg-white/15" />
              <span className="text-ink-500 dark:text-ink-300">
                6 spots left
              </span>
            </div>
          </div>

          <h1
            ref={titleRef}
            className="mt-8 text-5xl font-semibold leading-[1.02] tracking-tight text-ink-900 sm:text-7xl md:text-8xl dark:text-white"
            style={{ perspective: "800px" }}
          >
            {headline.map((t, i) => (
              <span
                key={i}
                className={`word mr-[0.22em] inline-block opacity-0 ${
                  t.accent ? "grad-text italic" : ""
                }`}
              >
                {t.w}
              </span>
            ))}
          </h1>

          <p
            data-hero-sub
            className="mx-auto mt-7 max-w-2xl text-lg text-ink-500 opacity-0 sm:text-xl dark:text-ink-300"
          >
            A small, senior team building{" "}
            <span className="font-medium text-ink-800 dark:text-white">
              Next.js apps
            </span>
            ,{" "}
            <span className="font-medium text-ink-800 dark:text-white">
              Shopify stores
            </span>{" "}
            and{" "}
            <span className="font-medium text-ink-800 dark:text-white">
              SEO engines
            </span>{" "}
            for brands that refuse to ship anything less than exceptional.
          </p>

          <div
            data-hero-cta
            className="mt-10 flex flex-wrap items-center justify-center gap-3 opacity-0"
          >
            <ButtonLink
              href="#projects"
              variant="accent"
              size="lg"
              className="shine-on-hover"
            >
              View our work
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="#contact" variant="ghost" size="lg">
              <Play className="h-4 w-4 fill-current" />
              Start a project
            </ButtonLink>
          </div>

          {/* Dark inset card */}
          <div
            data-hero-card
            className="relative mx-auto mt-16 max-w-5xl opacity-0"
          >
            <div className="relative overflow-hidden rounded-3xl bg-ink-900 p-2 shadow-[0_40px_100px_-30px_rgba(16,185,129,0.45)] ring-1 ring-ink-700">
              <div
                aria-hidden
                className="absolute -top-24 -right-24 h-80 w-80 rounded-full opacity-60 blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(45,212,191,0.55), transparent 70%)",
                }}
              />
              <div
                aria-hidden
                className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full opacity-50 blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(16,185,129,0.55), transparent 70%)",
                }}
              />
              <div className="relative rounded-2xl bg-ink-800/80 p-6 ring-1 ring-white/10 sm:p-10">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-emerald-200 ring-1 ring-white/10">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      Trusted by 40+ ambitious brands
                    </div>
                    <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                      From Figma to prod in{" "}
                      <span className="grad-text-dark">weeks, not months.</span>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-300">
                      We pair senior engineers with senior designers. No
                      hand-off theatre, no junior-led surprises — just clean
                      shipping.
                    </p>
                    <Link
                      href="#projects"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-emerald-300 transition hover:text-emerald-200"
                    >
                      See case studies <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    <HeroStat value="120+" label="Projects shipped" />
                    <HeroStat value="4.9★" label="Avg. client rating" />
                    <HeroStat value="7d" label="Avg. kickoff" />
                    <HeroStat value="100%" label="Senior team" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            data-hero-meta
            className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm text-ink-400 opacity-0"
          >
            <LogoChip>NOVA</LogoChip>
            <LogoChip>ATLAS</LogoChip>
            <LogoChip>LUMINA</LogoChip>
            <LogoChip>HELIX</LogoChip>
            <LogoChip>FORGE</LogoChip>
            <LogoChip>BLOOM</LogoChip>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
      <div className="text-2xl font-semibold text-white sm:text-3xl">
        {value}
      </div>
      <div className="mt-1 text-xs text-ink-300">{label}</div>
    </div>
  );
}

function LogoChip({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-sm font-semibold tracking-[0.2em] text-ink-400/70 transition hover:text-ink-700 dark:text-ink-400 dark:hover:text-white">
      {children}
    </span>
  );
}
