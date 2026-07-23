"use client";

import * as React from "react";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

const INTERACTIVE =
  "a, button, [role='button'], input, textarea, select, label, [data-cursor='pointer']";

export function CustomCursor() {
  const dotRef = React.useRef<HTMLDivElement>(null);
  const ringRef = React.useRef<HTMLDivElement>(null);
  const glowRef = React.useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = React.useState(false);
  const [isDark, setIsDark] = React.useState(false);

  React.useEffect(() => {
    const isTouch =
      typeof window !== "undefined" &&
      (matchMedia("(hover: none), (pointer: coarse)").matches ||
        "ontouchstart" in window);
    setEnabled(!isTouch);
  }, []);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const update = () =>
      setIsDark(document.documentElement.classList.contains("dark"));
    update();
    const mo = new MutationObserver(update);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => mo.disconnect();
  }, []);

  useGSAP(() => {
    if (!enabled || !dotRef.current || !ringRef.current || !glowRef.current)
      return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const glow = glowRef.current;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let gx = mx;
    let gy = my;
    let hovering = false;
    let rafId = 0;
    let ticking = false;

    dot.style.transform = `translate(-50%, -50%) translate(${mx}px, ${my}px)`;
    ring.style.transform = `translate(-50%, -50%) translate(${mx}px, ${my}px)`;
    glow.style.transform = `translate(-50%, -50%) translate(${mx}px, ${my}px)`;

    const startTick = () => {
      if (!ticking) {
        ticking = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      // Update dot immediately (no lag)
      dot.style.transform = `translate(-50%, -50%) translate(${mx}px, ${my}px)`;
      startTick();

      const target = e.target as HTMLElement;
      const interactive = target?.closest?.(INTERACTIVE);
      if (interactive && !hovering) {
        hovering = true;
        ring.style.transition =
          "transform 0.3s ease-out, border-width 0.3s, background-color 0.3s";
        ring.style.transform = `translate(-50%, -50%) translate(${mx}px, ${my}px) scale(1.7)`;
        ring.style.borderWidth = "1px";
        ring.style.backgroundColor = "rgba(16,185,129,0.12)";
        dot.style.transition = "transform 0.2s ease-out";
        dot.style.transform = `translate(-50%, -50%) translate(${mx}px, ${my}px) scale(0)`;
        glow.style.transition = "transform 0.3s ease-out, opacity 0.3s";
        glow.style.opacity = "0.75";
      } else if (!interactive && hovering) {
        hovering = false;
        ring.style.transition =
          "transform 0.3s ease-out, border-width 0.3s, background-color 0.3s";
        ring.style.transform = `translate(-50%, -50%) translate(${mx}px, ${my}px) scale(1)`;
        ring.style.borderWidth = "1.25px";
        ring.style.backgroundColor = "transparent";
        dot.style.transition = "transform 0.2s ease-out";
        dot.style.transform = `translate(-50%, -50%) translate(${mx}px, ${my}px) scale(1)`;
        glow.style.transition = "transform 0.3s ease-out, opacity 0.3s";
        glow.style.opacity = "0.45";
      }
    };

    // Lerp ring and glow in rAF for smooth trailing (no GSAP per-frame)
    const tick = () => {
      rx += (mx - rx) * 0.55;
      ry += (my - ry) * 0.55;
      gx += (mx - gx) * 0.35;
      gy += (my - gy) * 0.35;
      const rs = hovering ? 1.7 : 1;
      ring.style.transform = `translate(-50%, -50%) translate(${rx}px, ${ry}px) scale(${rs})`;
      glow.style.transform = `translate(-50%, -50%) translate(${gx}px, ${gy}px)`;

      // Stop the loop once settled so idle scroll doesn't compete for frame time
      const settled =
        Math.abs(mx - rx) < 0.1 &&
        Math.abs(my - ry) < 0.1 &&
        Math.abs(mx - gx) < 0.1 &&
        Math.abs(my - gy) < 0.1;
      if (settled) {
        ticking = false;
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    const onBlur = () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
      glow.style.opacity = "0";
    };
    const onFocus = () => {
      dot.style.opacity = "1";
      ring.style.opacity = "1";
      glow.style.opacity = hovering ? "0.75" : "0.45";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("blur", onBlur);
    window.addEventListener("focus", onFocus);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("focus", onFocus);
    };
  }, [enabled]);

  if (!enabled) return null;

  // Emerald + amber colors; slightly brighter in dark mode
  const glowBg = isDark
    ? "radial-gradient(circle, rgba(16,185,129,0.5) 0%, rgba(45,212,191,0.25) 40%, transparent 70%)"
    : "radial-gradient(circle, rgba(16,185,129,0.4) 0%, rgba(45,212,191,0.2) 40%, transparent 70%)";
  const dotBg = "radial-gradient(circle, #fbbf24 0%, #10b981 70%)";
  const ringColor = "rgba(16,185,129,0.95)";
  const ringShadow = isDark
    ? "0 0 12px rgba(16,185,129,0.55)"
    : "0 0 10px rgba(16,185,129,0.4)";

  return (
    <div className="pointer-events-none fixed inset-0 z-[300] hidden md:block">
      <div
        ref={glowRef}
        className="absolute top-0 left-0 h-24 w-24 rounded-full opacity-50"
        style={{
          background: glowBg,
          filter: "blur(8px)",
          willChange: "transform",
        }}
      />
      <div
        ref={ringRef}
        className={cn("absolute top-0 left-0 h-9 w-9 rounded-full")}
        style={{
          border: `1.5px solid ${ringColor}`,
          boxShadow: ringShadow,
          willChange: "transform",
        }}
      />
      <div
        ref={dotRef}
        className="absolute top-0 left-0 h-1.5 w-1.5 rounded-full"
        style={{
          background: dotBg,
          boxShadow: "0 0 8px rgba(251,191,36,0.8)",
          willChange: "transform",
        }}
      />
    </div>
  );
}
