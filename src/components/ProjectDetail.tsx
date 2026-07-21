"use client";

import * as React from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ExternalLink } from "lucide-react";
import type { Project } from "@/lib/data/projects";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { StackIconBadge } from "@/components/StackIcon";
import { GithubIcon } from "@/components/icons/GithubIcon";

export function ProjectDetailClient({ project }: { project: Project }) {
  const ref = React.useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (!ref.current) return;
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        "[data-pd-chip]",
        { opacity: 0, y: 16, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6 }
      )
        .fromTo(
          "[data-pd-title]",
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 1 },
          "-=0.3"
        )
        .fromTo(
          "[data-pd-desc]",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7 },
          "-=0.5"
        )
        .fromTo(
          "[data-pd-cta]",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 },
          "-=0.3"
        )
        .fromTo(
          "[data-pd-image]",
          { opacity: 0, y: 50, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 1.1 },
          "-=0.3"
        );
    },
    { scope: ref }
  );

  return (
    <section
      ref={ref}
      className="relative overflow-hidden pt-16 pb-10 sm:pt-24"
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
        <div className="mx-auto max-w-3xl text-center">
          <div data-pd-chip className="inline-flex opacity-0">
            <Badge variant="gradient">{project.categoryLabel}</Badge>
          </div>
          <h1
            data-pd-title
            className="mt-5 text-4xl font-semibold tracking-tight text-ink-900 opacity-0 sm:text-6xl lg:text-7xl dark:text-white"
          >
            {project.title}
          </h1>
          <p
            data-pd-desc
            className="mx-auto mt-5 max-w-2xl text-lg text-ink-500 opacity-0 dark:text-ink-300"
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
            <ButtonLink
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              size="lg"
            >
              <GithubIcon className="h-4 w-4" /> View on GitHub
            </ButtonLink>
          </div>
        </div>

        <div
          data-pd-image
          className="relative mx-auto mt-16 max-w-5xl opacity-0"
        >
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-ink-200/70 bg-ink-100 shadow-[0_40px_80px_-30px_rgba(16,185,129,0.35)] ring-1 ring-ink-200/60 dark:border-white/10 dark:bg-white/5">
            <Image
              src={project.thumbnail}
              alt={project.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
            <div className="absolute right-4 top-4">
              <StackIconBadge icon={project.stackIcon} size="md" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
