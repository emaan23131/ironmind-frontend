import { cn } from "@/lib/utils";
import type { Priority, Category, Decision, Status } from "./data";

const base = "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-medium tracking-tight border";

export function PriorityBadge({ value }: { value: Priority | string }) {
  const map = {
    critical: {
      label: "Critical",
      cls: "bg-crimson-soft text-[color:var(--crimson)] border-[color:var(--crimson)]/25",
      dot: "bg-crimson",
    },
    high: {
      label: "High",
      cls: "bg-amber-soft text-[color:var(--amber)] border-[color:var(--amber)]/25",
      dot: "bg-amber",
    },
    normal: {
      label: "Normal",
      cls: "bg-emerald-soft text-emerald border-emerald/25",
      dot: "bg-emerald",
    },
    low: {
      label: "Low",
      cls: "bg-teal-soft text-teal border-teal/25",
      dot: "bg-teal",
    },
  };

  const key = (value ?? "normal").toString().toLowerCase();

  const m = map[key as keyof typeof map] ?? map.normal;

  return (
    <span className={cn(base, m.cls)}>
      <span className={cn("size-1.5 rounded-full", m.dot)} />
      {m.label}
    </span>
  );
}

export function CategoryBadge({ value }: { value: Category }) {
  const label = value[0].toUpperCase() + value.slice(1);
  return (
    <span className={cn(base, "bg-surface-2 text-cool-gray border-hairline")}>{label}</span>
  );
}

export function DecisionBadge({ value }: { value: string }) {
  const map: Record<string, { label: string; cls: string }> = {
    approve: {
      label: "Needs approval",
      cls: "bg-amber-soft text-[color:var(--amber)] border-[color:var(--amber)]/25",
    },

    approval: {
      label: "Needs approval",
      cls: "bg-amber-soft text-[color:var(--amber)] border-[color:var(--amber)]/25",
    },

    "auto-send": {
      label: "Auto Send",
      cls: "bg-emerald-soft text-emerald border-emerald/25",
    },

    auto_reply: {
      label: "Auto Reply",
      cls: "bg-emerald-soft text-emerald border-emerald/25",
    },

    review: {
      label: "Review",
      cls: "bg-teal-soft text-teal border-teal/25",
    },

    ignore: {
      label: "Ignore",
      cls: "bg-surface-2 text-cool-gray border-hairline",
    },
  };

  const m = map[value] ?? {
    label: value,
    cls: "bg-surface-2 text-cool-gray border-hairline",
  };

  return (
    <span className={cn(base, m.cls)}>
      {m.label}
    </span>
  );
}

export function StatusBadge({ value }: { value: string }) {
  const map: Record<string, { label: string; cls: string; dot?: boolean }> = {
    pending: {
      label: "Awaiting approval",
      cls: "bg-amber-soft text-[color:var(--amber)] border-[color:var(--amber)]/25",
      dot: true,
    },

    waiting_approval: {
      label: "Awaiting approval",
      cls: "bg-amber-soft text-[color:var(--amber)] border-[color:var(--amber)]/25",
      dot: true,
    },

    sent: {
      label: "Sent",
      cls: "bg-emerald-soft text-emerald border-emerald/25",
    },

    replied: {
      label: "Replied",
      cls: "bg-emerald-soft text-emerald border-emerald/25",
    },

    auto_reply: {
      label: "Auto Reply",
      cls: "bg-emerald-soft text-emerald border-emerald/25",
    },

    rejected: {
      label: "Rejected",
      cls: "bg-crimson-soft text-[color:var(--crimson)] border-[color:var(--crimson)]/25",
    },

    send_failed: {
      label: "Send Failed",
      cls: "bg-crimson-soft text-[color:var(--crimson)] border-[color:var(--crimson)]/25",
    },

    ignored: {
      label: "Ignored",
      cls: "bg-surface-2 text-cool-gray border-hairline",
    },

    processing: {
      label: "Processing",
      cls: "bg-teal-soft text-teal border-teal/25",
      dot: true,
    },

    drafted: {
      label: "Drafted",
      cls: "bg-teal-soft text-teal border-teal/25",
    },
  };

  const m = map[value] ?? {
    label: value,
    cls: "bg-surface-2 text-cool-gray border-hairline",
  };

  return (
    <span className={cn(base, m.cls)}>
      {m.dot && (
        <span className="size-1.5 rounded-full bg-current pulse-dot" />
      )}
      {m.label}
    </span>
  );
}

export function NeedsReplyBadge({ value }: { value: boolean }) {
  return (
    <span className={cn(base, value ? "bg-emerald-soft text-emerald border-emerald/25" : "bg-surface-2 text-cool-gray border-hairline")}>
      {value ? "Reply required" : "No reply"}
    </span>
  );
}
