"use client";

import { GithubIcon } from "@/components/icons/GithubIcon";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowUp, ExternalLink } from "lucide-react";
import * as React from "react";

interface StickyProjectBarProps {
  liveUrl: string;
  githubUrl: string;
  showGithubUrl?: boolean;
  title: string;
}

export function StickyProjectBar({
  liveUrl,
  githubUrl,
  showGithubUrl,
  title,
}: StickyProjectBarProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useGSAP(() => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      y: visible ? 0 : 40,
      opacity: visible ? 1 : 0,
      duration: 0.4,
      ease: "power3.out",
    });
  }, [visible]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed inset-x-0 bottom-6 z-40 flex justify-center px-4 opacity-0"
      style={{ transform: "translateY(40px)" }}
    >
      <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-ink-200/70 bg-white p-1.5 shadow-[0_20px_60px_-20px_rgba(8,12,14,0.35)] dark:border-white/10 dark:bg-ink-800">
        <button
          onClick={scrollToTop}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-600 transition hover:bg-ink-50 dark:text-ink-200 dark:hover:bg-white/10"
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
        <span className="hidden h-5 w-px bg-ink-200 sm:block dark:bg-white/10" />
        <span className="hidden max-w-[180px] truncate px-2 text-sm font-medium text-ink-700 sm:block dark:text-ink-100">
          {title}
        </span>
        {showGithubUrl !== false && (
          <>
            <span className="h-5 w-px bg-ink-200 dark:bg-white/10" />
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium text-ink-700 transition hover:bg-ink-50 dark:text-ink-100 dark:hover:bg-white/10"
            >
              <GithubIcon className="h-4 w-4" />
              <span className="hidden sm:inline">Code</span>
            </a>
          </>
        )}
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-4 text-sm font-medium text-white shadow-[0_8px_20px_-8px_rgba(16,185,129,0.6)] transition hover:brightness-110"
        >
          <ExternalLink className="h-4 w-4" />
          <span className="hidden sm:inline">Live site</span>
        </a>
      </div>
    </div>
  );
}
