"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import type { Project } from "@/lib/data/projects";
import { StackIconBadge } from "@/components/StackIcon";
import { GithubIcon } from "@/components/icons/GithubIcon";

export function ProjectCard({ project }: { project: Project }) {
  const ref = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      const card = ref.current;
      const enter = () => {
        gsap.to(card, {
          y: -6,
          scale: 1.015,
          boxShadow: "0 30px 60px -30px rgba(16,185,129,0.45)",
          duration: 0.35,
          ease: "power2.out",
        });
        gsap.to(card.querySelector(".thumb"), {
          scale: 1.06,
          duration: 0.6,
          ease: "power2.out",
        });
      };
      const leave = () => {
        gsap.to(card, {
          y: 0,
          scale: 1,
          boxShadow: "0 1px 2px rgba(15,20,36,0.06)",
          duration: 0.35,
          ease: "power2.out",
        });
        gsap.to(card.querySelector(".thumb"), {
          scale: 1,
          duration: 0.6,
          ease: "power2.out",
        });
      };
      card.addEventListener("mouseenter", enter);
      card.addEventListener("mouseleave", leave);
      return () => {
        card.removeEventListener("mouseenter", enter);
        card.removeEventListener("mouseleave", leave);
      };
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      className="animated-border group relative flex w-full flex-col overflow-hidden rounded-2xl border border-ink-200/80 bg-white shadow-sm ring-1 ring-transparent surface-transition hover:border-transparent hover:ring-transparent dark:border-white/10 dark:bg-white/5"
    >
      {/* Stretched link overlay — makes the whole card clickable */}
      <Link
        href={`/projects/${project.slug}`}
        className="absolute inset-0 z-0"
        aria-label={`View ${project.title} case study`}
      />
      <div className="pointer-events-none relative z-10 w-full aspect-[16/10] overflow-hidden bg-ink-100 dark:bg-white/5">
        <Image
          src={project.thumbnail}
          alt={project.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="thumb object-cover transition-transform duration-500"
        />
        <div className="absolute left-3 top-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-medium text-ink-700 shadow-sm dark:bg-ink-900/80 dark:text-ink-100">
            {project.categoryLabel}
          </span>
        </div>
        <div className="absolute right-3 top-3">
          <StackIconBadge icon={project.stackIcon} />
        </div>
      </div>

      <div className="pointer-events-none relative z-10 flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold text-ink-800 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
              {project.title}
            </h3>
            <p className="mt-1 line-clamp-2 text-sm text-ink-500 dark:text-ink-300">
              {project.shortDescription}
            </p>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 3).map((t) => (
              <span
                key={t}
                className="rounded-full bg-ink-50 px-2 py-0.5 text-[11px] font-medium text-ink-600 ring-1 ring-ink-200/60 dark:bg-white/5 dark:text-ink-200 dark:ring-white/10"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="pointer-events-auto relative z-20 flex items-center gap-1.5">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-600 transition hover:border-emerald-400 hover:text-emerald-600 dark:border-white/10 dark:bg-white/5 dark:text-ink-200 dark:hover:border-emerald-400 dark:hover:text-emerald-400"
              title="Live site"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            {project.showGithubUrl !== false && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-600 transition hover:border-emerald-400 hover:text-emerald-600 dark:border-white/10 dark:bg-white/5 dark:text-ink-200 dark:hover:border-emerald-400 dark:hover:text-emerald-400"
                title="GitHub"
              >
                <GithubIcon className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
