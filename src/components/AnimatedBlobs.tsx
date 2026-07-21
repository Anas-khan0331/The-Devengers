import { cn } from "@/lib/utils";

type Variant = "emerald" | "teal" | "amber" | "lime";

const colors: Record<Variant, string> = {
  emerald: "bg-emerald-400/50",
  teal: "bg-teal-300/50",
  lime: "bg-lime-300/50",
  amber: "bg-amber-300/50",
};

export function AnimatedBlobs({
  className,
  variants = ["emerald", "teal", "amber"],
}: {
  className?: string;
  variants?: Variant[];
}) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {variants[0] && (
        <span
          className={`blob blob-a ${colors[variants[0]]}`}
          style={{ width: 420, height: 420, top: "-80px", left: "-60px" }}
        />
      )}
      {variants[1] && (
        <span
          className={`blob blob-b ${colors[variants[1]]}`}
          style={{ width: 380, height: 380, top: "30%", right: "-80px" }}
        />
      )}
      {variants[2] && (
        <span
          className={`blob blob-c ${colors[variants[2]]}`}
          style={{ width: 320, height: 320, bottom: "-80px", left: "30%" }}
        />
      )}
    </div>
  );
}
