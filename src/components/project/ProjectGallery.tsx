"use client";

import * as React from "react";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import { Lightbox } from "./Lightbox";
import { MobileImageCarousel } from "./MobileImageCarousel";

interface ProjectGalleryProps {
  thumbnail: string;
  gallery: string[];
  title: string;
}

export function ProjectGallery({
  thumbnail,
  gallery,
  title,
}: ProjectGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);
  const all = [thumbnail, ...gallery];

  return (
    <>
      {/* Mobile: native swipeable carousel (more reliable touch behavior) */}
      <div className="sm:hidden">
        <MobileImageCarousel
          images={all.map((src, i) => ({
            src,
            alt:
              i === 0 ? `${title} — featured` : `${title} screenshot ${i + 1}`,
          }))}
          onImageClick={(i) => setLightboxIndex(i)}
        />
      </div>

      {/* Desktop: grid with lightbox */}
      <div className="mx-auto hidden w-full max-w-5xl gap-3 sm:grid sm:gap-4 md:grid-cols-6">
        {/* Featured (large) */}
        <button
          onClick={() => setLightboxIndex(0)}
          className="group relative col-span-6 w-full aspect-[4/3] sm:aspect-[16/10] overflow-hidden rounded-2xl sm:rounded-3xl border border-ink-200/70 bg-ink-100 shadow-sm md:col-span-4 dark:border-white/10 dark:bg-white/5"
        >
          <Image
            src={all[0]}
            alt={`${title} — featured`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 66vw"
            priority
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-ink-900/40 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          <span className="absolute right-3 top-3 sm:right-4 sm:top-4 inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white text-ink-800 opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100">
            <ZoomIn className="h-4 w-4" />
          </span>
          <span className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 rounded-full bg-white px-2.5 py-1 sm:px-3 text-xs font-medium text-ink-800 opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100">
            Click to enlarge
          </span>
        </button>

        {/* Side stack — 2-col on mobile, stacked on desktop */}
        <div className="col-span-6 grid grid-cols-2 gap-3 sm:gap-4 md:col-span-2 md:grid-cols-1">
          {all.slice(1, 3).map((src, i) => (
            <button
              key={src}
              onClick={() => setLightboxIndex(i + 1)}
              className="group relative w-full aspect-[4/3] overflow-hidden rounded-2xl sm:rounded-3xl border border-ink-200/70 bg-ink-100 shadow-sm md:aspect-auto md:h-full dark:border-white/10 dark:bg-white/5"
            >
              <Image
                src={src}
                alt={`${title} screenshot ${i + 2}`}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink-900/40 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="absolute right-2 top-2 sm:right-3 sm:top-3 inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white text-ink-800 opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100">
                <ZoomIn className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </span>
            </button>
          ))}
        </div>

        {/* Bottom row — 2-col on mobile+ */}
        {all.slice(3).map((src, i) => (
          <button
            key={src}
            onClick={() => setLightboxIndex(i + 3)}
            className="group relative col-span-3 sm:col-span-3 w-full aspect-[4/3] sm:aspect-[16/10] overflow-hidden rounded-2xl sm:rounded-3xl border border-ink-200/70 bg-ink-100 shadow-sm md:col-span-2 dark:border-white/10 dark:bg-white/5"
          >
            <Image
              src={src}
              alt={`${title} screenshot ${i + 4}`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink-900/40 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <span className="absolute right-2 top-2 sm:right-3 sm:top-3 inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-white text-ink-800 opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100">
              <ZoomIn className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </span>
          </button>
        ))}
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={all.map((src, i) => ({
            src,
            alt:
              i === 0 ? `${title} — featured` : `${title} screenshot ${i + 1}`,
          }))}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}
