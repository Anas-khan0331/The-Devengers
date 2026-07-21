"use client";

import * as React from "react";
import { Plus, Minus } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const faqs = [
  {
    q: "How long does a typical project take?",
    a: "Most marketing sites ship in 4–6 weeks. Headless Shopify builds run 6–8 weeks. Custom MERN web apps vary from 8–14 weeks depending on scope. We always share a detailed timeline in our proposal so there are no surprises.",
  },
  {
    q: "What's your pricing model?",
    a: "We work on fixed-price project engagements with clearly defined scopes, milestones and deliverables. Typical marketing sites start around $15k, Shopify builds around $25k, and custom web apps from $40k+. Every quote is tailored to your goals.",
  },
  {
    q: "Do you work with early-stage startups?",
    a: "Yes — about a third of our clients are funded startups. We've helped teams go from Figma to production MVP in as little as 5 weeks, and we're comfortable working with tight runways and fast-moving product teams.",
  },
  {
    q: "Which technologies do you specialize in?",
    a: "Our core stack is Next.js, React, TypeScript and Tailwind on the frontend; Node.js, Express and MongoDB on the backend; Shopify Hydrogen for headless commerce; and WordPress (headless via WPGraphQL) when a CMS-first workflow makes sense.",
  },
  {
    q: "Do you offer ongoing maintenance and support?",
    a: "Absolutely. We offer monthly retainers that cover bug fixes, performance monitoring, content updates, and feature iteration. Most clients stay on a retainer after launch because the ROI of ongoing optimization is huge.",
  },
  {
    q: "How do we get started?",
    a: "Send us a message through the contact form or email hello@devengers.com. We'll schedule a 20-minute discovery call within 2 business days, then follow up with a detailed proposal and timeline within a week.",
  },
  {
    q: "Can you work with our existing design team?",
    a: "Yes. We regularly collaborate with in-house design teams and external agencies. We can work from your Figma files directly, or pair our designers with yours for a hybrid workflow.",
  },
  {
    q: "Do you sign NDAs?",
    a: "Of course. We're happy to sign mutual NDAs before any detailed discussions. Just mention it in your initial message and we'll send ours over.",
  },
];

function FaqItem({
  q,
  a,
  isOpen,
  onToggle,
  index,
}: {
  q: string;
  a: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  const contentRef = React.useRef<HTMLDivElement>(null);
  const innerRef = React.useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!contentRef.current || !innerRef.current) return;
    const targetH = isOpen ? innerRef.current.offsetHeight : 0;
    gsap.to(contentRef.current, {
      height: targetH,
      duration: 0.45,
      ease: "power3.out",
      overwrite: "auto",
    });
  }, [isOpen]);

  return (
    <div
      className={`animated-border animated-border-slow group rounded-2xl border border-ink-200/70 bg-white transition-all surface-transition dark:border-white/10 dark:bg-white/5 ${
        isOpen
          ? "border-transparent shadow-[0_20px_50px_-20px_rgba(16,185,129,0.25)]"
          : ""
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 p-6 text-left"
      >
        <div className="flex items-start gap-4">
          <span
            className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-semibold transition-colors ${
              isOpen
                ? "bg-gradient-to-br from-emerald-500 to-teal-500 text-white"
                : "bg-ink-50 text-ink-500 dark:bg-white/5 dark:text-ink-300"
            }`}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            className={`text-base font-semibold transition-colors sm:text-lg ${
              isOpen
                ? "text-ink-900 dark:text-white"
                : "text-ink-800 dark:text-ink-100"
            }`}
          >
            {q}
          </span>
        </div>
        <span
          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full ring-1 transition-all ${
            isOpen
              ? "bg-gradient-to-br from-emerald-500 to-teal-500 text-white ring-transparent rotate-0"
              : "bg-white text-ink-600 ring-ink-200 group-hover:ring-emerald-300 dark:bg-white/5 dark:text-ink-200 dark:ring-white/10"
          }`}
        >
          {isOpen ? (
            <Minus className="h-4 w-4" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
        </span>
      </button>
      <div ref={contentRef} className="h-0 overflow-hidden">
        <div ref={innerRef} className="px-6 pb-6 pl-[4.5rem]">
          <p className="leading-relaxed text-ink-600 dark:text-ink-300">{a}</p>
        </div>
      </div>
    </div>
  );
}

export function FAQ() {
  const [openIdx, setOpenIdx] = React.useState<number | null>(0);

  return (
    <section id="faq" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-2xl dark:opacity-20"
        style={{
          background:
            "radial-gradient(ellipse, rgba(16,185,129,0.45) 0%, rgba(251,191,36,0.25) 50%, transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal className="text-center">
          <div data-reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-500/30 dark:bg-white/5 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Frequently asked
            </span>
          </div>
          <h2
            data-reveal
            className="mt-4 text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl lg:text-6xl dark:text-white"
          >
            Questions? <span className="grad-text italic">Answers.</span>
          </h2>
          <p
            data-reveal
            className="mx-auto mt-4 max-w-xl text-lg text-ink-500 dark:text-ink-300"
          >
            Everything you probably wanted to know before working with us. Still
            curious? Drop us a message below.
          </p>
        </Reveal>

        <Reveal className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} data-reveal>
              <FaqItem
                q={f.q}
                a={f.a}
                index={i}
                isOpen={openIdx === i}
                onToggle={() => setOpenIdx(openIdx === i ? null : i)}
              />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
