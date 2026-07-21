"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, Sparkles, ArrowUpRight, ChevronRight } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ButtonLink } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

const links = [
  { href: "#services", label: "Services", n: "01" },
  { href: "#stack", label: "Stack", n: "02" },
  { href: "#projects", label: "Projects", n: "03" },
  { href: "#testimonials", label: "Testimonials", n: "04" },
  { href: "#faq", label: "FAQ", n: "05" },
  { href: "#contact", label: "Contact", n: "06" },
];

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);
  const innerRef = React.useRef<HTMLDivElement>(null);
  const iconRef = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when menu is open
  React.useEffect(() => {
    if (open) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = original;
      };
    }
  }, [open]);

  // Hamburger icon rotation
  useGSAP(() => {
    if (!iconRef.current) return;
    gsap.to(iconRef.current, {
      rotate: open ? 180 : 0,
      duration: 0.45,
      ease: "power3.out",
    });
  }, [open]);

  // Menu slide + stagger animations
  useGSAP(() => {
    if (!menuRef.current || !innerRef.current) return;
    const menu = menuRef.current;
    const items = menu.querySelectorAll<HTMLElement>("[data-menu-item]");
    const footer = menu.querySelector<HTMLElement>("[data-menu-footer]");

    if (open) {
      const targetH = innerRef.current.scrollHeight;
      gsap.fromTo(
        menu,
        { height: 0, opacity: 0 },
        {
          height: targetH,
          opacity: 1,
          duration: 0.55,
          ease: "power3.out",
          onComplete: () => {
            gsap.set(menu, { height: "auto" });
          },
        },
      );
      gsap.fromTo(
        items,
        { opacity: 0, x: -24, y: 8 },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: "power3.out",
          delay: 0.15,
        },
      );
      if (footer) {
        gsap.fromTo(
          footer,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", delay: 0.45 },
        );
      }
    } else {
      const currentH = menu.offsetHeight;
      gsap.fromTo(
        menu,
        { height: currentH, opacity: 1 },
        { height: 0, opacity: 0, duration: 0.4, ease: "power3.in" },
      );
      gsap.to(items, { opacity: 0, x: -16, duration: 0.25, stagger: 0.02 });
      if (footer) gsap.to(footer, { opacity: 0, duration: 0.2 });
    }
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-500 surface-transition",
        scrolled
          ? "border-b border-ink-200/60 bg-cream-50/90 shadow-[0_4px_40px_-20px_rgba(16,185,129,0.2)] backdrop-blur-md dark:border-white/10 dark:bg-ink-900/90 dark:shadow-[0_4px_40px_-20px_rgba(16,185,129,0.3)]"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-[72px] sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5"
          onClick={close}
        >
          <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-500 to-amber-400 text-white shadow-[0_8px_20px_-8px_rgba(16,185,129,0.6)] transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
            <Sparkles className="h-4 w-4" />
            <span className="absolute inset-0 rounded-2xl ring-1 ring-white/30" />
          </span>
          <span className="text-lg font-semibold tracking-tight text-ink-800 dark:text-ink-50">
            Devengers
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="relative rounded-full px-4 py-2.5 text-base font-medium text-ink-700 transition-colors hover:text-ink-900 dark:text-ink-200 dark:hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <ThemeToggle />
          </div>
          <div className="hidden md:block">
            <ButtonLink
              href="#contact"
              variant="accent"
              size="sm"
              className="shine-on-hover"
            >
              Get a Quote
              <ArrowUpRight className="h-3.5 w-3.5" />
            </ButtonLink>
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 bg-white md:hidden dark:border-white/10 dark:bg-white/5 dark:text-ink-100"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span
            ref={iconRef}
            className="inline-flex h-5 w-5 items-center justify-center"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </span>
        </button>
      </div>

      {/* Mobile menu — animated */}
      <div
        ref={menuRef}
        className="relative h-0 overflow-hidden border-t border-ink-200/60 bg-cream-50 md:hidden dark:border-white/10 dark:bg-ink-900"
        style={{ height: 0, opacity: 0 }}
      >
        <div
          ref={innerRef}
          className="mx-auto flex max-w-7xl flex-col px-5 pb-8 pt-4"
        >
          <nav className="flex flex-col">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={close}
                data-menu-item
                className="group relative flex items-center justify-between rounded-2xl px-3 py-3.5 opacity-0 transition-colors hover:bg-white/80 dark:hover:bg-white/5"
                style={{ transform: "translateX(-24px)" }}
              >
                <span className="flex items-center gap-4">
                  <span className="text-xs font-medium text-ink-400 transition-colors group-hover:text-emerald-600 dark:text-ink-500 dark:group-hover:text-emerald-400">
                    {l.n}
                  </span>
                  <span className="text-base font-medium text-ink-800 dark:text-ink-100">
                    {l.label}
                  </span>
                </span>
                <ChevronRight className="h-4 w-4 text-ink-400 transition-transform group-hover:translate-x-1 group-hover:text-emerald-600 dark:text-ink-500 dark:group-hover:text-emerald-400" />
              </Link>
            ))}
          </nav>

          <div
            data-menu-footer
            className="mt-4 flex items-center gap-3 border-t border-ink-200/60 pt-5 opacity-0 dark:border-white/10"
          >
            <ThemeToggle />
            <ButtonLink
              href="#contact"
              variant="accent"
              size="md"
              className="flex-1 justify-center shine-on-hover"
              onClick={close}
            >
              Get a Quote
              <ArrowUpRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </div>
    </header>
  );
}
