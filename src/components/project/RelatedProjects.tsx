import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data/projects";
import { Badge } from "@/components/ui/badge";
import { StackIconBadge } from "@/components/StackIcon";

export function RelatedProjects({
  current,
  all,
}: {
  current: Project;
  all: Project[];
}) {
  const related = all
    .filter((p) => p.slug !== current.slug)
    .slice(0, 3);

  if (related.length === 0) return null;

  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
              More work
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl dark:text-white">
              Related projects
            </h2>
          </div>
          <Link
            href="/#projects"
            className="hidden items-center gap-1.5 text-sm font-medium text-ink-600 transition hover:text-emerald-600 sm:inline-flex dark:text-ink-300 dark:hover:text-emerald-400"
          >
            View all projects <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:gap-6 sm:grid-cols-2 md:grid-cols-3">
          {related.map((p) => (
            <Link
              key={p.slug}
              href={`/projects/${p.slug}`}
              className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-ink-200/80 bg-white shadow-sm surface-transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-[0_20px_50px_-20px_rgba(16,185,129,0.4)] dark:border-white/10 dark:bg-white/5"
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-ink-100 dark:bg-white/5">
                <Image
                  src={p.thumbnail}
                  alt={p.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute left-3 top-3">
                  <Badge variant="soft">{p.categoryLabel}</Badge>
                </div>
                <div className="absolute right-3 top-3">
                  <StackIconBadge icon={p.stackIcon} />
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <h3 className="text-base font-semibold text-ink-800 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                  {p.title}
                </h3>
                <p className="line-clamp-2 text-sm text-ink-500 dark:text-ink-300">
                  {p.shortDescription}
                </p>
                <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                  View case study <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
