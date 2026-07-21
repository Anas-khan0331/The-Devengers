import { ArrowUpRight, Mail, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { RevealSingle } from "@/components/Reveal";

export function CTA() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <RevealSingle>
          <div className="relative overflow-hidden rounded-[2rem] bg-ink-900 p-2 shadow-[0_60px_120px_-40px_rgba(16,185,129,0.5)] ring-1 ring-ink-700">
            <div
              aria-hidden
              className="absolute -top-32 -left-24 h-96 w-96 rounded-full opacity-60 blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(16,185,129,0.7), transparent 70%)",
              }}
            />
            <div
              aria-hidden
              className="absolute -bottom-32 -right-24 h-96 w-96 rounded-full opacity-60 blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(45,212,191,0.65), transparent 70%)",
              }}
            />
            <div
              aria-hidden
              className="absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(251,191,36,0.5), transparent 70%)",
              }}
            />
            <div className="noise" />
            <div className="relative rounded-[1.5rem] bg-ink-800/80 p-10 text-white sm:p-16">
              <div className="mx-auto max-w-2xl text-center">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium ring-1 ring-white/20">
                  <Mail className="h-3.5 w-3.5" /> hello@devengers.com
                </span>
                <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">
                  Let's build{" "}
                  <span className="grad-text-dark italic">
                    something great.
                  </span>
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-white/80">
                  Tell us about your project — we usually reply within a
                  business day with next steps and a rough timeline.
                </p>
                <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                  <ButtonLink
                    href="mailto:hello@devengers.com"
                    variant="accent"
                    size="lg"
                    className="shine-on-hover"
                  >
                    <Sparkles className="h-4 w-4" />
                    Start a project
                    <ArrowUpRight className="h-4 w-4" />
                  </ButtonLink>
                  <ButtonLink
                    href="mailto:hello@devengers.com"
                    variant="ghost"
                    size="lg"
                    className="!bg-white/10 !text-white !ring-white/25 hover:!bg-white/20"
                  >
                    Book a 20-min call
                  </ButtonLink>
                </div>
                <p className="mt-8 text-xs text-white/50">
                  Usually reply in under 24 hours · No obligations
                </p>
              </div>
            </div>
          </div>
        </RevealSingle>
      </div>
    </section>
  );
}
