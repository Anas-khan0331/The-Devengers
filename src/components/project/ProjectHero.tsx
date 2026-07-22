"use client";

import * as React from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ExternalLink, Calendar, Building2, Tag, Users } from "lucide-react";
import type { Project } from "@/lib/data/projects";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { StackIconBadge } from "@/components/StackIcon";
import { GithubIcon } from "@/components/icons/GithubIcon";

export function ProjectHero({ project }: { project: Project }) {
  const ref = React.useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        "[data-pd-chip]",
        { opacity: 0, y: 16, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6 },
      )
        .fromTo(
          "[data-pd-meta]",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.05 },
          "-=0.3",
        )
        .fromTo(
          "[data-pd-title]",
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 1 },
          "-=0.3",
        )
        .fromTo(
          "[data-pd-desc]",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7 },
          "-=0.5",
        )
        .fromTo(
          "[data-pd-cta]",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 },
          "-=0.3",
        )
        .fromTo(
          "[data-pd-image]",
          { opacity: 0, y: 50, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 1.1 },
          "-=0.3",
        );
    },
    { scope: ref },
  );

  const metaItems = [
    { icon: Building2, label: "Client", value: project.client },
    { icon: Calendar, label: "Year", value: project.year },
    { icon: Tag, label: "Category", value: project.categoryLabel },
    { icon: Users, label: "Role", value: "Design · Eng" },
  ];

  return (
    <section
      ref={ref}
      className="relative overflow-hidden pt-14 pb-10 sm:pt-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 -z-0 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-2xl dark:opacity-25"
        style={{
          background:
            "radial-gradient(ellipse, rgba(16,185,129,0.55) 0%, rgba(45,212,191,0.35) 40%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div data-pd-chip className="inline-flex opacity-0">
            <Badge variant="gradient">{project.categoryLabel}</Badge>
          </div>

          {/* Meta row */}
          <div
            className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-ink-500 opacity-0"
            data-pd-meta
          >
            {metaItems.map((m) => {
              const Icon = m.icon;
              return (
                <span
                  key={m.label}
                  className="inline-flex items-center gap-1.5"
                >
                  <Icon className="h-3.5 w-3.5 text-emerald-500" />
                  <span className="text-ink-400 dark:text-ink-400">
                    {m.label}:
                  </span>
                  <span className="font-medium text-ink-700 dark:text-ink-100">
                    {m.value}
                  </span>
                </span>
              );
            })}
          </div>

          <h1
            data-pd-title
            className="mt-6 text-4xl font-semibold tracking-tight text-ink-900 opacity-0 sm:text-6xl lg:text-7xl dark:text-white"
          >
            {project.title}
          </h1>
          <p
            data-pd-desc
            className="mx-auto mt-5 max-w-2xl text-lg text-ink-500 opacity-0 sm:text-xl dark:text-ink-300"
          >
            {project.shortDescription}
          </p>

          <div
            data-pd-cta
            className="mt-10 flex flex-wrap items-center justify-center gap-3 opacity-0"
          >
            <ButtonLink
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="accent"
              size="lg"
              className="shine-on-hover"
            >
              <ExternalLink className="h-4 w-4" /> Visit live site
            </ButtonLink>
            {project.showGithubUrl !== false && (
              <ButtonLink
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
                size="lg"
              >
                <GithubIcon className="h-4 w-4" /> View source on GitHub
              </ButtonLink>
            )}
          </div>
        </div>

        {/* Hero image */}
        <div
          data-pd-image
          className="relative mx-auto mt-10 sm:mt-16 w-full max-w-6xl px-0 opacity-0"
        >
          <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] overflow-hidden rounded-2xl sm:rounded-3xl border border-ink-200/70 bg-ink-100 shadow-[0_40px_80px_-30px_rgba(16,185,129,0.35)] ring-1 ring-ink-200/60 dark:border-white/10 dark:bg-white/5">
            <Image
              src={project.thumbnail}
              alt={project.title}
              fill
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 90vw, 1152px"
              className="object-cover"
            />
            <div className="absolute right-3 top-3 sm:right-4 sm:top-4">
              <StackIconBadge icon={project.stackIcon} size="md" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
