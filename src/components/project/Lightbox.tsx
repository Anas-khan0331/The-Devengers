"use client";

import * as React from "react";
import { X, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

interface LightboxProps {
  images: { src: string; alt: string }[];
  initialIndex: number;
  onClose: () => void;
}

export function Lightbox({ images, initialIndex, onClose }: LightboxProps) {
  const [index, setIndex] = React.useState(initialIndex);
  const overlayRef = React.useRef<HTMLDivElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const touchStart = React.useRef<{ x: number; y: number } | null>(null);
  const didSwipe = React.useRef(false);

  const next = (e?: React.MouseEvent | React.TouchEvent) => {
    e?.stopPropagation();
    setIndex((i) => (i + 1) % images.length);
  };
  const prev = (e?: React.MouseEvent | React.TouchEvent) => {
    e?.stopPropagation();
    setIndex((i) => (i - 1 + images.length) % images.length);
  };

  const onImageTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
    didSwipe.current = false;
  };
  const onImageTouchMove = (e: React.TouchEvent) => {
    if (!touchStart.current) return;
    const t = e.touches[0];
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
      didSwipe.current = true;
    }
  };
  const onImageTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      e.stopPropagation();
      if (dx < 0) next();
      else prev();
    }
  };

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  useGSAP(
    () => {
      if (!overlayRef.current || !contentRef.current) return;
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: "power2.out" },
      );
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, scale: 0.96, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: "power3.out" },
      );
    },
    { scope: overlayRef },
  );

  const current = images[index];

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-ink-900/95 p-4 opacity-0 sm:p-8"
      onClick={onClose}
    >
      <div
        ref={contentRef}
        className="relative flex h-full max-h-[90vh] w-full max-w-6xl flex-col opacity-0"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 pb-4">
          <div className="flex items-center gap-2 text-sm text-white/80">
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium ring-1 ring-white/20">
              {index + 1} / {images.length}
            </span>
            <span className="hidden truncate text-white/70 sm:inline">
              {current.alt}
            </span>
          </div>
          <button
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/20"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Image area */}
        <div
          className="relative w-full flex-1 min-h-0 overflow-hidden rounded-xl sm:rounded-2xl bg-ink-800 ring-1 ring-white/10 touch-pan-y"
          onTouchStart={onImageTouchStart}
          onTouchMove={onImageTouchMove}
          onTouchEnd={onImageTouchEnd}
        >
          <Image
            src={current.src}
            alt={current.alt}
            fill
            sizes="100vw"
            className="object-contain"
            priority
          />

          {/* Prev/Next arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={prev}
                onTouchStart={(e) => e.stopPropagation()}
                onTouchEnd={(e) => e.stopPropagation()}
                className="absolute left-2 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink-800 shadow-lg transition hover:bg-white active:scale-95 sm:left-4 sm:h-11 sm:w-11"
                aria-label="Previous"
                style={{ touchAction: "manipulation" }}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={next}
                onTouchStart={(e) => e.stopPropagation()}
                onTouchEnd={(e) => e.stopPropagation()}
                className="absolute right-2 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink-800 shadow-lg transition hover:bg-white active:scale-95 sm:right-4 sm:h-11 sm:w-11"
                aria-label="Next"
                style={{ touchAction: "manipulation" }}
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Thumbnail strip */}
        {images.length > 1 && (
          <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
            {images.map((img, i) => (
              <button
                key={img.src}
                onClick={(e) => {
                  e.stopPropagation();
                  setIndex(i);
                }}
                className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg ring-2 transition ${
                  i === index
                    ? "ring-emerald-400"
                    : "ring-white/10 opacity-60 hover:opacity-100"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
