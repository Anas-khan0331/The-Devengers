import { Sparkles, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const services = [
  "Web Development",
  "SEO Optimization",
  "Shopify E-commerce",
  "MERN Stack Apps",
  "UI / UX Design",
];

const company = [
  { href: "#services", label: "Services" },
  { href: "#stack", label: "Stack" },
  { href: "#projects", label: "Projects" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

function SocialIcon({ d, label }: { d: string; label: string }) {
  return (
    <a
      href="#"
      aria-label={label}
      className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-600 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400 hover:text-emerald-600 hover:shadow-[0_10px_20px_-10px_rgba(16,185,129,0.4)] dark:border-white/10 dark:bg-white/5 dark:text-ink-300 dark:hover:border-emerald-400 dark:hover:text-emerald-400"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d={d} />
      </svg>
    </a>
  );
}

export function Footer() {
  return (
    <footer className="relative border-t border-ink-200/70 bg-white/80 surface-transition dark:border-white/10 dark:bg-white/[0.02]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="group flex items-center gap-2.5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-500 to-amber-400 text-white shadow-[0_8px_20px_-8px_rgba(16,185,129,0.6)] transition-transform group-hover:rotate-6">
                <Sparkles className="h-4.5 w-4.5" />
              </span>
              <span className="text-lg font-semibold tracking-tight text-ink-800 dark:text-white">
                Devengers
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-500 dark:text-ink-300">
              A small, senior team building fast web apps, Shopify stores and
              SEO systems for ambitious brands. Based globally, shipping daily.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <SocialIcon
                label="X"
                d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z"
              />
              <SocialIcon
                label="GitHub"
                d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.69 1.25 3.34.96.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.4-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
              />
              <SocialIcon
                label="LinkedIn"
                d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.84v1.51h.05c.53-1 1.82-2.06 3.75-2.06 4 0 4.75 2.64 4.75 6.07v5.48h-4v-4.87c0-1.16-.02-2.65-1.62-2.65-1.62 0-1.87 1.26-1.87 2.57v4.95h-4v-11Z"
              />
              <SocialIcon
                label="Dribbble"
                d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.6 4.62A8.4 8.4 0 0 1 20.5 12c-.3-.06-3.3-.67-6.34-.29-.08-.2-.16-.4-.25-.6-.18-.43-.38-.85-.6-1.27 3.34-1.36 4.84-3.32 5.3-3.22ZM12 3.5a8.5 8.5 0 0 1 5.58 2.08c-.38.52-1.73 2.36-4.96 3.56A52.4 52.4 0 0 0 8.8 4.06 8.47 8.47 0 0 1 12 3.5ZM7.04 5.17a80.7 80.7 0 0 1 3.8 5.04c-4.78 1.27-9 1.25-9.44 1.25a8.54 8.54 0 0 1 5.64-6.29ZM3.5 12c0-.09 0-.18.01-.27.44.01 5.35.07 10.46-1.45.3.57.57 1.15.82 1.74-.14.04-.27.08-.4.13-5.36 1.73-8.2 6.45-8.44 6.84A8.46 8.46 0 0 1 3.5 12Zm4.04 8.02c.16-.33 2.27-4.54 8.02-6.61l.07-.02c1.44 3.73 2.03 6.87 2.18 7.74A8.46 8.46 0 0 1 12 22.5a8.44 8.44 0 0 1-4.46-1.48Zm11.2-2.52c-.1-.62-.64-3.63-1.99-7.3 2.87-.46 5.38.29 5.69.39a8.5 8.5 0 0 1-3.7 6.91Z"
              />
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink-800 dark:text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-500 dark:text-ink-300">
              {services.map((s) => (
                <li key={s}>
                  <Link
                    href="#services"
                    className="group inline-flex items-center gap-1.5 transition hover:text-ink-800 dark:hover:text-white"
                  >
                    {s}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink-800 dark:text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-500 dark:text-ink-300">
              {company.map((c) => (
                <li key={c.href}>
                  <Link
                    href={c.href}
                    className="transition hover:text-ink-800 dark:hover:text-white"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mt-6 text-sm font-semibold text-ink-800 dark:text-white">
              Contact
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm text-ink-500 dark:text-ink-300">
              <li>anasmehboobkhan1122@gmail.com</li>
              <li>+92 323 7900263</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-ink-200/70 pt-6 text-sm text-ink-400 sm:flex-row sm:items-center dark:border-white/10">
          <p>© {new Date().getFullYear()} Devengers. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            Built with
            <span className="grad-text font-semibold">Next.js + Tailwind</span>
            and a lot of coffee.
          </p>
        </div>
      </div>
    </footer>
  );
}
