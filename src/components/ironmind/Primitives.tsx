import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Card({
  title,
  subtitle,
  actions,
  children,
  className,
  padded = true,
}: {
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  padded?: boolean;
}) {
  return (
    <section className={cn("overflow-hidden rounded-2xl border border-hairline bg-[color:var(--surface)]", className)}>
      {(title || actions) && (
        <header className="flex items-center justify-between border-b border-hairline px-5 py-3.5">
          <div>
            {title && <h3 className="text-sm font-medium tracking-tight text-warm-white">{title}</h3>}
            {subtitle && <p className="mt-0.5 text-[11px] text-cool-gray">{subtitle}</p>}
          </div>
          {actions}
        </header>
      )}
      <div className={cn(padded && "p-5")}>{children}</div>
    </section>
  );
}

export function Stat({
  label,
  value,
  hint,
  trend,
  accent = "emerald",
}: {
  label: string;
  value: string | number;
  hint?: string;
  trend?: { value: string; direction: "up" | "down" | "flat" };
  accent?: "emerald" | "teal" | "amber" | "crimson" | "neutral";
}) {
  const dot: Record<string, string> = {
    emerald: "bg-emerald",
    teal: "bg-teal",
    amber: "bg-[color:var(--amber)]",
    crimson: "bg-[color:var(--crimson)]",
    neutral: "bg-cool-gray",
  };
  return (
    <div className="relative overflow-hidden rounded-2xl border border-hairline bg-[color:var(--surface)] p-5">
      <div className="flex items-center gap-2">
        <span className={cn("size-1.5 rounded-full", dot[accent])} />
        <span className="text-[11px] uppercase tracking-[0.18em] text-cool-gray">{label}</span>
      </div>
      <div className="mt-3 flex items-baseline gap-3">
        <span className="font-display text-[40px] leading-none tracking-tight text-warm-white">
          {value}
        </span>
        {trend && (
          <span
            className={cn(
              "font-mono text-[11px]",
              trend.direction === "up" && "text-emerald",
              trend.direction === "down" && "text-[color:var(--crimson)]",
              trend.direction === "flat" && "text-cool-gray",
            )}
          >
            {trend.direction === "up" ? "▲" : trend.direction === "down" ? "▼" : "▬"} {trend.value}
          </span>
        )}
      </div>
      {hint && <div className="mt-1.5 text-[11.5px] text-cool-gray">{hint}</div>}
    </div>
  );
}
