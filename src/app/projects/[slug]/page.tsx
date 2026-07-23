import {
  ArrowLeft,
  ArrowUpRight,
  Sparkles,
  AlertCircle,
  Lightbulb,
  BookOpen,
  Wrench,
  Image as ImageIcon,
  TrendingUp,
  ExternalLink,
  Quote,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  projects,
  getProjectBySlug,
  getNextProject,
} from "@/lib/data/projects";
import { ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { ProjectHero } from "@/components/project/ProjectHero";
import { ProjectGallery } from "@/components/project/ProjectGallery";
import { AnimatedMetric } from "@/components/project/AnimatedMetric";
import { RelatedProjects } from "@/components/project/RelatedProjects";
import { StickyProjectBar } from "@/components/project/StickyProjectBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CTA } from "@/components/CTA";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} — Devengers`,
    description: project.shortDescription,
  };
}

const tocItems = [
  { href: "#overview", label: "Overview", icon: BookOpen },
  { href: "#challenge", label: "Challenge", icon: AlertCircle },
  { href: "#solution", label: "Solution", icon: Lightbulb },
  { href: "#stack", label: "Tech Stack", icon: Wrench },
  { href: "#gallery", label: "Gallery", icon: ImageIcon },
  { href: "#results", label: "Results", icon: TrendingUp },
];

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  const next = getNextProject(slug);

  const metricGradients = [
    "from-emerald-500 to-teal-500",
    "from-teal-500 to-amber-400",
    "from-amber-400 to-lime-500",
    "from-lime-500 to-emerald-500",
  ];

  return (
    <main>
      <Navbar />
      <ProjectHero project={project} />

      {/* Table of contents — sticky on desktop */}
      <section className="relative py-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="rounded-3xl border border-ink-200/70 bg-white p-6 surface-transition dark:border-white/10 dark:bg-white/5">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <span className="text-xs font-medium uppercase tracking-wider text-ink-400">
                  In this case study
                </span>
                <h2 className="mt-1 text-lg font-semibold text-ink-900 dark:text-white">
                  Jump to a section
                </h2>
              </div>
              <nav className="flex flex-wrap gap-2">
                {tocItems.map((t) => {
                  const Icon = t.icon;
                  return (
                    <Link
                      key={t.href}
                      href={t.href}
                      className="group inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-4 py-2 text-sm font-medium text-ink-700 transition hover:-translate-y-0.5 hover:border-emerald-400 hover:text-emerald-700 hover:shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-ink-200 dark:hover:border-emerald-400 dark:hover:text-emerald-400"
                    >
                      <Icon className="h-3.5 w-3.5 transition group-hover:scale-110" />
                      {t.label}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section id="overview" className="relative scroll-mt-24 py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="sticky top-28">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-500/30 dark:bg-white/5 dark:text-emerald-300">
                <BookOpen className="h-3 w-3" />
                01 · Overview
              </span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl dark:text-white">
                What we built.
              </h2>
            </div>
          </div>
          <div className="lg:col-span-8">
            <p className="text-xl leading-relaxed text-ink-700 dark:text-ink-200">
              {project.overview}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { k: "Client", v: project.client },
                { k: "Year", v: project.year },
                { k: "Category", v: project.categoryLabel },
                { k: "Role", v: "Design · Eng" },
              ].map((item) => (
                <div
                  key={item.k}
                  className="rounded-2xl border border-ink-200/70 bg-white p-4 dark:border-white/10 dark:bg-white/5"
                >
                  <div className="text-xs uppercase tracking-wider text-ink-400">
                    {item.k}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-ink-800 dark:text-white">
                    {item.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Problem / Solution — side-by-side */}
      <section id="challenge" className="relative scroll-mt-24 py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white px-3 py-1 text-xs font-medium text-amber-700 dark:border-amber-500/30 dark:bg-white/5 dark:text-amber-300">
              <AlertCircle className="h-3 w-3" />
              02 · Challenge &amp; Solution
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl dark:text-white">
              From problem to <span className="grad-text italic">outcome.</span>
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Problem */}
            <div className="relative overflow-hidden rounded-3xl border border-amber-200/60 bg-gradient-to-br from-amber-50 to-orange-50 p-8 dark:border-amber-500/20 dark:from-amber-900/20 dark:to-orange-900/10">
              <div
                aria-hidden
                className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-amber-300/30 blur-2xl dark:bg-amber-500/20"
              />
              <div className="relative">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-700 ring-1 ring-amber-500/30 dark:text-amber-300">
                  <AlertCircle className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-ink-900 dark:text-white">
                  The Problem
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink-700 dark:text-ink-200">
                  {project.problem}
                </p>
              </div>
            </div>

            {/* Solution */}
            <div
              id="solution"
              className="scroll-mt-24 relative overflow-hidden rounded-3xl border border-emerald-200/60 bg-gradient-to-br from-emerald-50 via-teal-50 to-amber-50 p-8 dark:border-emerald-500/20 dark:from-emerald-900/20 dark:via-teal-900/15 dark:to-amber-900/10"
            >
              <div
                aria-hidden
                className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-emerald-300/30 blur-2xl dark:bg-emerald-500/20"
              />
              <div
                aria-hidden
                className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-teal-300/30 blur-2xl dark:bg-teal-500/20"
              />
              <div className="relative">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-sm">
                  <Lightbulb className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-ink-900 dark:text-white">
                  Our Solution
                </h3>
                <ul className="mt-4 space-y-3">
                  {project.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-ink-700 dark:text-ink-100"
                    >
                      <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-sm">
                        <Sparkles className="h-3 w-3" />
                      </span>
                      <span className="text-[15px] leading-relaxed">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section id="stack" className="relative scroll-mt-24 py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-3 py-1 text-xs font-medium text-teal-700 dark:border-teal-400/30 dark:bg-white/5 dark:text-teal-300">
              <Wrench className="h-3 w-3" />
              03 · Tech Stack
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl dark:text-white">
              Built with.
            </h2>
            <p className="mt-3 text-ink-500 dark:text-ink-300">
              The tools and technologies that powered this project.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {project.techStack.map((t) => (
              <Badge key={t} variant="outline" className="px-4 py-2 text-sm">
                {t}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      {(project.gallery?.length ?? 0) > 0 && (
        <section id="gallery" className="relative scroll-mt-24 py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-3 py-1 text-xs font-medium text-violet-700 dark:border-violet-400/30 dark:bg-white/5 dark:text-violet-300">
                  <ImageIcon className="h-3 w-3" />
                  04 · Gallery
                </span>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl dark:text-white">
                  Screenshots.
                </h2>
                <p className="mt-3 text-ink-500 dark:text-ink-300">
                  Click any image to open the lightbox.
                </p>
              </div>
              <span className="text-sm text-ink-400">
                {(project.gallery?.length ?? 0) + 1} images
              </span>
            </div>
            <ProjectGallery
              thumbnail={project.thumbnail}
              gallery={project.gallery ?? []}
              title={project.title}
            />
          </div>
        </section>
      )}
      {project.testimonial && (
        <section className="relative py-16">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <figure className="relative overflow-hidden rounded-3xl border border-ink-200/70 bg-white p-8 shadow-[0_30px_80px_-40px_rgba(16,185,129,0.3)] surface-transition sm:p-12 dark:border-white/10 dark:bg-white/5 dark:shadow-[0_30px_80px_-40px_rgba(16,185,129,0.2)]">
              <div
                aria-hidden
                className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 opacity-30 blur-2xl"
              />
              <Quote className="absolute right-8 top-8 h-12 w-12 text-ink-100 dark:text-white/10" />
              <div className="relative">
                <blockquote className="text-xl font-medium leading-relaxed text-ink-800 sm:text-2xl dark:text-white">
                  &quot;{project.testimonial.quote}&quot;
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 text-sm font-semibold text-white shadow-md ring-4 ring-white dark:ring-ink-900">
                    {project.testimonial.name
                      .split(" ")
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")
                      .toUpperCase()}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-ink-800 dark:text-white">
                      {project.testimonial.name}
                    </div>
                    <div className="text-sm text-ink-500 dark:text-ink-300">
                      {project.testimonial.role}
                    </div>
                  </div>
                </figcaption>
              </div>
            </figure>
          </div>
        </section>
      )}
      {project.results && project.results.length > 0 && (
        <section id="results" className="relative scroll-mt-24 py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-12 max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-500/30 dark:bg-white/5 dark:text-emerald-300">
                <TrendingUp className="h-3 w-3" />
                05 · Results
              </span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl dark:text-white">
                Measurable <span className="grad-text italic">impact.</span>
              </h2>
              <p className="mt-3 text-ink-500 dark:text-ink-300">
                Real numbers from production, measured after launch.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.results.map((r, i) => (
                <AnimatedMetric
                  key={r.label}
                  value={r.value}
                  label={r.label}
                  gradient={metricGradients[i % metricGradients.length]}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Live/GitHub big CTA */}
      <section className="relative py-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="rounded-3xl border border-ink-200/70 bg-white p-8 surface-transition dark:border-white/10 dark:bg-white/5 sm:p-10">
            <div
              className={`grid gap-8 ${
                project.showGithubUrl !== false ? "md:grid-cols-2" : ""
              }`}
            >
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 p-6 text-white shadow-[0_20px_50px_-20px_rgba(16,185,129,0.5)] transition hover:-translate-y-0.5 hover:shadow-[0_30px_70px_-20px_rgba(16,185,129,0.6)]"
              >
                <div
                  aria-hidden
                  className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/20 blur-2xl"
                />
                <div className="relative">
                  <ExternalLink className="h-6 w-6" />
                  <h3 className="mt-4 text-xl font-semibold">
                    Visit live site
                  </h3>
                  <p className="mt-1.5 text-sm text-white/85">
                    See the finished product in production.
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium">
                    Open
                    <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </a>
              {project.showGithubUrl !== false && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative overflow-hidden rounded-2xl border border-ink-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-[0_20px_50px_-20px_rgba(16,185,129,0.35)] dark:border-white/10 dark:bg-white/5"
                >
                  <div className="relative">
                    <GithubIcon className="h-6 w-6 text-ink-800 dark:text-white" />
                    <h3 className="mt-4 text-xl font-semibold text-ink-900 dark:text-white">
                      View on GitHub
                    </h3>
                    <p className="mt-1.5 text-sm text-ink-500 dark:text-ink-300">
                      Explore the source code and implementation details.
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                      Open repository
                      <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Next / Back navigation */}
      <section className="relative py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 sm:px-8 sm:flex-row sm:items-center">
          <ButtonLink href="/#projects" variant="ghost" size="md">
            <ArrowLeft className="h-4 w-4" /> Back to all projects
          </ButtonLink>
          {next && (
            <Link
              href={`/projects/${next.slug}`}
              className="group inline-flex items-center gap-4 rounded-2xl border border-ink-200 bg-white p-3 pr-5 shadow-sm surface-transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-[0_20px_50px_-20px_rgba(16,185,129,0.35)] dark:border-white/10 dark:bg-white/5"
            >
              <span className="text-xs font-medium uppercase tracking-wider text-ink-400">
                Next →
              </span>
              <span className="text-sm font-semibold text-ink-800 dark:text-white">
                {next.title}
              </span>
            </Link>
          )}
        </div>
      </section>

      <RelatedProjects current={project} all={projects} />
      <CTA />
      <Footer />

      <StickyProjectBar
        liveUrl={project.liveUrl}
        githubUrl={project.githubUrl}
        showGithubUrl={project.showGithubUrl}
        title={project.title}
      />
    </main>
  );
}
