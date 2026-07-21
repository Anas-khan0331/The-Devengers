import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeScript } from "@/components/theme-script";
import { CustomCursor } from "@/components/CustomCursor";
import "./globals.css";

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Devengers — Fast, Scalable Web Experiences",
  description:
    "Devengers is a premium digital agency crafting blazing-fast web apps, Shopify stores, SEO systems and custom MERN solutions.",
  keywords: [
    "web development agency",
    "Next.js",
    "Shopify",
    "SEO",
    "MERN stack",
    "UI UX design",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={space.variable} suppressHydrationWarning>
      <body className="min-h-surface-transition min-h-screen antialiased">
        <ThemeScript />
        <ThemeProvider>
          <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden surface-transition">
            {/* Emerald aurora — top-left */}
            <div
              aria-hidden
              className="aurora"
              style={{
                width: 700,
                height: 700,
                top: "-200px",
                left: "-160px",
                background:
                  "radial-gradient(circle, rgba(16,185,129,0.55) 0%, transparent 65%)",
              }}
            />
            {/* Teal aurora — top-right */}
            <div
              aria-hidden
              className="aurora"
              style={{
                width: 620,
                height: 620,
                top: "20%",
                right: "-180px",
                background:
                  "radial-gradient(circle, rgba(45,212,191,0.45) 0%, transparent 65%)",
                animationDelay: "-7s",
              }}
            />
            {/* Amber accent — bottom */}
            <div
              aria-hidden
              className="aurora"
              style={{
                width: 540,
                height: 540,
                bottom: "-180px",
                left: "20%",
                background:
                  "radial-gradient(circle, rgba(245,158,11,0.35) 0%, transparent 65%)",
                animationDelay: "-14s",
              }}
            />
            {/* Subtle grid */}
            <div
              aria-hidden
              className="absolute inset-0 opacity-[0.035] dark:opacity-[0.06]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(16,24,26,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(16,24,26,0.6) 1px, transparent 1px)",
                backgroundSize: "56px 56px",
                maskImage:
                  "radial-gradient(ellipse at center, black 40%, transparent 80%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse at center, black 40%, transparent 80%)",
              }}
            />
            <div className="noise" />
          </div>
          <CustomCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
