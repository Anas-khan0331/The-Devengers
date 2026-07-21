"use client";

import * as React from "react";
import { useTheme } from "@/components/ThemeProvider";
import { Sun, Moon, Monitor } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  const cycle = () => {
    // cycle: light -> dark -> system -> light
    if (theme === "light") setTheme("dark");
    else if (theme === "dark") setTheme("system");
    else setTheme("light");
  };

  const current = theme ?? "system";
  const effective = resolvedTheme ?? systemTheme ?? "light";

  const Icon =
    current === "system" ? Monitor : effective === "dark" ? Moon : Sun;

  const label =
    current === "system"
      ? "System theme"
      : current === "dark"
        ? "Dark theme"
        : "Light theme";

  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={label}
      title={`${label} (click to change)`}
      className="group relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-200/70 bg-white text-ink-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400 hover:text-emerald-600 hover:shadow-[0_10px_25px_-10px_rgba(16,185,129,0.5)] dark:border-white/10 dark:bg-white/5 dark:text-ink-200 dark:hover:border-emerald-400 dark:hover:text-emerald-400"
    >
      {/* Avoid hydration mismatch: render neutral until mounted */}
      {!mounted ? (
        <Sun className="h-4 w-4" />
      ) : (
        <>
          <Icon className="h-4 w-4 transition-transform duration-500 group-hover:rotate-12" />
          {current === "system" && (
            <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-ink-900" />
          )}
        </>
      )}
    </button>
  );
}
