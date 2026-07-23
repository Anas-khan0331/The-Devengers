"use client";

import * as React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Check,
  Loader2,
  ArrowUpRight,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import emailjs from "@emailjs/browser";

const projectTypes = [
  "Marketing website",
  "Shopify / E-commerce",
  "Custom web app (MERN)",
  "SEO / Programmatic",
  "UI / UX design",
  "Something else",
];

const budgetRanges = [
  "$200 – $500",
  "$500 – $1500",
  "$1500 – $3000",
  "Not sure yet",
];

interface FormState {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  message: string;
}

const initialState: FormState = {
  name: "",
  email: "",
  company: "",
  projectType: "",
  budget: "",
  message: "",
};

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-1 text-sm font-medium text-ink-700 dark:text-ink-200">
        {label}
        {required && <span className="text-amber-500">*</span>}
      </span>
      {children}
      {error && (
        <span className="mt-1.5 block text-xs font-medium text-rose-600 dark:text-rose-400">
          {error}
        </span>
      )}
    </label>
  );
}

const inputBase =
  "w-full rounded-2xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-800 placeholder:text-ink-400 outline-none transition-all surface-transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-200/50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-ink-400 dark:focus:border-emerald-400 dark:focus:ring-emerald-500/20";

export function Contact() {
  const [form, setForm] = React.useState<FormState>(initialState);
  const [errors, setErrors] = React.useState<Partial<FormState>>({});
  const [status, setStatus] = React.useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = "Please tell us your name";
    if (!form.email.trim()) next.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Please enter a valid email";
    if (!form.message.trim() || form.message.trim().length < 10)
      next.message = "Please share a bit more about your project (10+ chars)";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          name: form.name,
          email: form.email,
          company: form.company || "—",
          project_type: form.projectType || "—",
          budget: form.budget || "—",
          message: form.message,
          time: new Date().toLocaleString(),
        },
        { publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY! },
      );
      setStatus("success");
    } catch (err) {
      console.error("Failed to send message:", err);
      setStatus("error");
    }
  };

  const reset = () => {
    setForm(initialState);
    setErrors({});
    setStatus("idle");
  };

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="text-center">
          <div data-reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white px-3 py-1 text-xs font-medium text-amber-700 dark:border-amber-500/30 dark:bg-white/5 dark:text-amber-300">
              <MessageSquare className="h-3 w-3" />
              Let&apos;s talk
            </span>
          </div>
          <h2
            data-reveal
            className="mt-4 text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl lg:text-6xl dark:text-white"
          >
            Start a <span className="grad-text italic">conversation.</span>
          </h2>
          <p
            data-reveal
            className="mx-auto mt-4 max-w-xl text-lg text-ink-500 dark:text-ink-300"
          >
            Tell us about your project and we&apos;ll get back within one
            business day with next steps.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          {/* Left — contact info */}
          <Reveal className="lg:col-span-2">
            <div
              data-reveal
              className="relative h-full overflow-hidden rounded-3xl bg-ink-900 p-8 text-white shadow-[0_40px_80px_-30px_rgba(16,185,129,0.4)] ring-1 ring-ink-700 sm:p-10"
            >
              <div
                aria-hidden
                className="absolute -top-20 -left-20 h-64 w-64 rounded-full opacity-60 blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(16,185,129,0.7), transparent 70%)",
                }}
              />
              <div
                aria-hidden
                className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full opacity-50 blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(251,191,36,0.5), transparent 70%)",
                }}
              />
              <div className="noise" />
              <div className="relative">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 shadow-lg">
                  <Sparkles className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight">
                  Prefer to reach out directly?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-300">
                  Email us, give us a call, or drop by — we love talking shop
                  about ambitious projects.
                </p>

                <ul className="mt-8 space-y-5">
                  <li className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
                      <Mail className="h-4 w-4 text-emerald-300" />
                    </span>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-ink-400">
                        Email
                      </div>
                      <a
                        href="mailto:anasmehboobkhan1122@gmail.com"
                        className="text-sm font-medium text-white hover:text-emerald-300"
                      >
                        anasmehboobkhan1122@gmail.com
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
                      <Phone className="h-4 w-4 text-emerald-300" />
                    </span>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-ink-400">
                        Phone
                      </div>
                      <a
                        href="tel:+923237900263"
                        className="text-sm font-medium text-white hover:text-emerald-300"
                      >
                        +92 323 7900263
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
                      <MapPin className="h-4 w-4 text-emerald-300" />
                    </span>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-ink-400">
                        Studio
                      </div>
                      <div className="text-sm font-medium text-white">
                        Pakistan
                      </div>
                    </div>
                  </li>
                </ul>

                <div className="mt-10 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                  <div className="flex items-center gap-2 text-sm font-medium text-emerald-300">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                    Currently accepting Q1 2026 projects
                  </div>
                  <p className="mt-2 text-xs text-ink-300">
                    Average response time: under 24 hours.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right — form */}
          <Reveal className="lg:col-span-3">
            <div
              data-reveal
              className="relative overflow-hidden rounded-3xl border border-ink-200/70 bg-white p-8 shadow-sm surface-transition dark:border-white/10 dark:bg-white/5 sm:p-10"
            >
              {status === "error" ? (
                <div className="flex min-h-[480px] flex-col items-center justify-center text-center">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-rose-100 dark:bg-rose-500/15">
                    <MessageSquare className="h-7 w-7 text-rose-600 dark:text-rose-400" />
                  </span>
                  <h3 className="mt-6 text-2xl font-semibold text-ink-900 dark:text-white">
                    Something went wrong
                  </h3>
                  <p className="mt-3 max-w-md text-ink-500 dark:text-ink-300">
                    We couldn&apos;t send your message. Please try again, or
                    email us directly at{" "}
                    <a
                      href="mailto:anasmehboobkhan1122@gmail.com"
                      className="font-medium text-emerald-600 hover:underline dark:text-emerald-400"
                    >
                      anasmehboobkhan1122@gmail.com
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-8 inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-5 py-2.5 text-sm font-medium text-ink-700 transition hover:border-emerald-400 hover:text-emerald-700 dark:border-white/10 dark:bg-white/5 dark:text-ink-200"
                  >
                    Try again
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              ) : status === "success" ? (
                <div className="flex min-h-[480px] flex-col items-center justify-center text-center">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 shadow-[0_20px_40px_-15px_rgba(16,185,129,0.6)]">
                    <Check className="h-7 w-7 text-white" strokeWidth={3} />
                  </span>
                  <h3 className="mt-6 text-2xl font-semibold text-ink-900 dark:text-white">
                    Message received!
                  </h3>
                  <p className="mt-3 max-w-md text-ink-500 dark:text-ink-300">
                    Thanks {form.name.split(" ")[0] || "there"} — we&apos;ve got
                    your message and will reply to{" "}
                    <span className="font-medium text-ink-800 dark:text-white">
                      {form.email}
                    </span>{" "}
                    within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-8 inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-5 py-2.5 text-sm font-medium text-ink-700 transition hover:border-emerald-400 hover:text-emerald-700 dark:border-white/10 dark:bg-white/5 dark:text-ink-200"
                  >
                    Send another message
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-5" noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Your name" required error={errors.name}>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        placeholder="Jane Cooper"
                        className={inputBase}
                      />
                    </Field>
                    <Field label="Email" required error={errors.email}>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => update("email", e.target.value)}
                        placeholder="jane@company.com"
                        className={inputBase}
                      />
                    </Field>
                  </div>

                  <Field label="Company">
                    <input
                      type="text"
                      value={form.company}
                      onChange={(e) => update("company", e.target.value)}
                      placeholder="Acme Inc. (optional)"
                      className={inputBase}
                    />
                  </Field>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Project type">
                      <select
                        value={form.projectType}
                        onChange={(e) => update("projectType", e.target.value)}
                        className={`${inputBase} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23627170%22 stroke-width=%222.5%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22><polyline points=%226 9 12 15 18 9%22/></svg>')] bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10`}
                      >
                        <option value="">Select a type…</option>
                        {projectTypes.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Budget range">
                      <select
                        value={form.budget}
                        onChange={(e) => update("budget", e.target.value)}
                        className={`${inputBase} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23627170%22 stroke-width=%222.5%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22><polyline points=%226 9 12 15 18 9%22/></svg>')] bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10`}
                      >
                        <option value="">Select a range…</option>
                        {budgetRanges.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <Field
                    label="Tell us about your project"
                    required
                    error={errors.message}
                  >
                    <textarea
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      placeholder="We're building a new Shopify storefront and need help with design + development…"
                      rows={5}
                      className={`${inputBase} resize-none`}
                    />
                  </Field>

                  <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                    <p className="text-xs text-ink-400">
                      By submitting you agree to our privacy policy. We&apos;ll
                      never share your info.
                    </p>
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="shine-on-hover inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-amber-400 px-7 py-3 text-sm font-semibold text-white shadow-[0_14px_40px_-12px_rgba(16,185,129,0.6)] transition-all hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending…
                        </>
                      ) : (
                        <>
                          Send message
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
