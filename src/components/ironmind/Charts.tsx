import { cn } from "@/lib/utils";

// Minimal SVG donut (no external chart lib for tight control)
export function Donut({
  data,
  size = 180,
  thickness = 14,
  centerLabel,
  centerValue,
}: {
  data: { label: string; value: number; color: string }[];
  size?: number;
  thickness?: number;
  centerLabel?: string;
  centerValue?: string | number;
}) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  let offset = 0;
  const cx = size / 2;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={cx} cy={cx} r={r} strokeWidth={thickness} stroke="var(--surface-3)" fill="none" />
        {data.map((d, i) => {
          const len = (d.value / total) * c;
          const el = (
            <circle
              key={i}
              cx={cx}
              cy={cx}
              r={r}
              strokeWidth={thickness}
              stroke={d.color}
              fill="none"
              strokeDasharray={`${len} ${c - len}`}
              strokeDashoffset={-offset}
              strokeLinecap="butt"
            />
          );
          offset += len;
          return el;
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {centerValue !== undefined && (
          <span className="font-display text-3xl leading-none tracking-tight text-warm-white">
            {centerValue}
          </span>
        )}
        {centerLabel && (
          <span className="mt-1 text-[10px] uppercase tracking-[0.18em] text-cool-gray">{centerLabel}</span>
        )}
      </div>
    </div>
  );
}

export function Legend({ data }: { data: { label: string; value: number; color: string }[] }) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  return (
    <ul className="space-y-2.5">
      {data.map((d) => (
        <li key={d.label} className="flex items-center gap-3 text-xs">
          <span className="size-2 rounded-full" style={{ background: d.color }} />
          <span className="flex-1 text-warm-white">{d.label}</span>
          <span className="font-mono tabular-nums text-cool-gray">
            {d.value} <span className="text-cool-gray/60">· {Math.round((d.value / total) * 100)}%</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export function BarChart({
  data,
  height = 160,
  labels,
  className,
}: {
  data: number[];
  labels?: string[];
  height?: number;
  className?: string;
}) {
  const max = Math.max(...data, 1);
  return (
    <div className={cn("w-full", className)}>
      <div className="flex items-end gap-1.5" style={{ height }}>
        {data.map((v, i) => {
          const h = (v / max) * (height - 20);
          const highlight = i === data.length - 1;
          return (
            <div key={i} className="group relative flex flex-1 flex-col items-center justify-end">
              <div
                className={cn(
                  "w-full rounded-t-md transition-all",
                  highlight ? "bg-emerald" : "bg-[color:var(--surface-3)] group-hover:bg-teal/70",
                )}
                style={{ height: h }}
              />
              <span className="absolute -top-5 hidden font-mono text-[10px] text-cool-gray group-hover:block">
                {v}
              </span>
            </div>
          );
        })}
      </div>
      {labels && (
        <div className="mt-2 flex gap-1.5">
          {labels.map((l, i) => (
            <span key={i} className="flex-1 text-center font-mono text-[10px] text-cool-gray">
              {l}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export function HBar({
  items,
  max,
}: {
  items: { label: string; value: number }[];
  max?: number;
}) {
  const m = max ?? Math.max(...items.map((i) => i.value), 1);
  return (
    <ul className="space-y-3">
      {items.map((it) => (
        <li key={it.label}>
          <div className="mb-1 flex items-baseline justify-between text-xs">
            <span className="text-warm-white">{it.label}</span>
            <span className="font-mono tabular-nums text-cool-gray">{it.value}</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[color:var(--surface-3)]">
            <div className="h-full rounded-full bg-gradient-to-r from-emerald to-teal" style={{ width: `${(it.value / m) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Sparkline({ data, height = 40, className }: { data: number[]; height?: number; className?: string }) {
  const w = 120;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const points = data
    .map((v, i) => `${(i / (data.length - 1)) * w},${height - ((v - min) / range) * (height - 4) - 2}`)
    .join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${height}`} width="100%" height={height} preserveAspectRatio="none" className={className}>
      <polyline points={points} fill="none" stroke="var(--emerald)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
