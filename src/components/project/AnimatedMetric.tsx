"use client";

import * as React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface AnimatedMetricProps {
  value: string;
  label: string;
  gradient: string;
}

/**
 * Parses a value like "120+", "4.9★", "7d", "-62%", "99.99%" into
 * a number + suffix. Animates the number from 0 on scroll.
 */
function parseValue(value: string): {
  num: number;
  prefix: string;
  suffix: string;
  decimals: number;
} {
  const match = value.match(/^(-?)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return { num: 0, prefix: "", suffix: value, decimals: 0 };
  const [, minus, numStr, suffix] = match;
  const num = parseFloat(numStr);
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
  return {
    num,
    prefix: minus === "-" ? "-" : "",
    suffix,
    decimals,
  };
}

export function AnimatedMetric({
  value,
  label,
  gradient,
}: AnimatedMetricProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const numRef = React.useRef<HTMLSpanElement>(null);
  const parsed = parseValue(value);

  useGSAP(
    () => {
      if (!ref.current || !numRef.current) return;
      const obj = { v: 0 };
      gsap.to(obj, {
        v: parsed.num,
        duration: 1.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          once: true,
        },
        onUpdate: () => {
          if (numRef.current) {
            numRef.current.textContent =
              parsed.prefix + obj.v.toFixed(parsed.decimals);
          }
        },
      });
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      className="group relative overflow-hidden rounded-3xl border border-ink-200/70 bg-white p-7 surface-transition hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(16,185,129,0.4)] dark:border-white/10 dark:bg-white/5"
    >
      <span
        aria-hidden
        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${gradient}`}
      />
      <div className="text-3xl font-semibold text-ink-900 sm:text-4xl dark:text-white">
        <span ref={numRef}>0</span>
        <span>{parsed.suffix}</span>
      </div>
      <div className="mt-2 text-sm text-ink-500 dark:text-ink-300">{label}</div>
    </div>
  );
}
