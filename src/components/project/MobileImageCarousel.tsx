"use client";

import * as React from "react";
import Image from "next/image";
import { ZoomIn } from "lucide-react";

interface MobileImageCarouselProps {
  images: { src: string; alt: string }[];
  onImageClick?: (index: number) => void;
}

export function MobileImageCarousel({
  images,
  onImageClick,
}: MobileImageCarouselProps) {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [active, setActive] = React.useState(0);

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const idx = Math.round(track.scrollLeft / track.clientWidth);
    setActive(Math.max(0, Math.min(images.length - 1, idx)));
  };

  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" });
  };

  return (
    <div className="w-full">
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="no-scrollbar flex w-full snap-x snap-mandatory overflow-x-auto scroll-smooth"
      >
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => onImageClick?.(i)}
            className="relative aspect-[4/3] w-full shrink-0 snap-center overflow-hidden rounded-2xl border border-ink-200/70 bg-ink-100 dark:border-white/10 dark:bg-white/5"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="100vw"
              priority={i === 0}
              className="object-cover"
            />
            <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-ink-800 shadow-lg">
              <ZoomIn className="h-4 w-4" />
            </span>
          </button>
        ))}
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex items-center justify-center gap-2">
          <span className="text-xs font-medium text-ink-400 dark:text-ink-300">
            {active + 1} / {images.length}
          </span>
          <div className="flex gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to image ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === active
                    ? "w-5 bg-emerald-500"
                    : "w-1.5 bg-ink-300 dark:bg-white/20"
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
