import { cn } from "@/lib/utils";

export function ConfidenceBar({ value, className }: { value: number; className?: string }) {
  const color =
    value >= 85 ? "bg-emerald" : value >= 65 ? "bg-[color:var(--amber)]" : "bg-[color:var(--crimson)]";
  const label =
    value >= 90 ? "Very high" : value >= 75 ? "High" : value >= 60 ? "Moderate" : "Low";
  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="flex items-baseline justify-between">
        <span className="text-[11px] uppercase tracking-[0.14em] text-cool-gray">AI confidence</span>
        <span className="font-mono text-xs text-warm-white tabular-nums">
          {value}% <span className="text-cool-gray">· {label}</span>
        </span>
      </div>
      <div className="h-1 w-full overflow-hidden rounded-full bg-surface-3">
        <div className={cn("h-full rounded-full transition-all", color)} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
