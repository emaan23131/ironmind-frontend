import { Fragment } from "react";
import {
  Inbox,
  Scan,
  Flag,
  Pen,
  Clock3,
  CheckCircle2,
  Send,
  Ban,
} from "lucide-react";
import type { ActivityEvent } from "./data";
import { cn } from "@/lib/utils";
const ICONS = {
  received: Inbox,
  analyzed: Scan,
  prioritized: Flag,
  drafted: Pen,
  waiting: Clock3,
  approved: CheckCircle2,
  sent: Send,
  ignored: Ban,
} as const;
const TONE: Record<ActivityEvent["kind"], string> = {
  received: "text-warm-white bg-[color:var(--surface-3)]",
  analyzed: "text-teal bg-teal-soft",
  prioritized: "text-[color:var(--amber)] bg-amber-soft",
  drafted: "text-teal bg-teal-soft",
  waiting: "text-[color:var(--amber)] bg-amber-soft",
  approved: "text-emerald bg-emerald-soft",
  sent: "text-emerald bg-emerald-soft",
  ignored: "text-cool-gray bg-[color:var(--surface-3)]",
};

export function Timeline({ events }: { events: ActivityEvent[] }) {
  return (
    <ol className="relative">
      {events.map((e, idx) => {
        const Icon = Inbox;
        const last = idx === events.length - 1;
        return (
          <Fragment key={e.id}>
            <li className="relative grid grid-cols-[auto_1fr] gap-4 pb-6">
              <div className="relative flex flex-col items-center">
                <div className={cn("relative z-10 flex size-8 items-center justify-center rounded-full ring-1 ring-white/5", TONE[e.kind])}>
                  <Icon className="size-3.5" strokeWidth={1.75} />
                </div>
                {!last && <div className="mt-1 w-px flex-1 bg-hairline" />}
              </div>
              <div className="min-w-0 pb-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-warm-white">{e.title}</span>
                  <span className="font-mono text-[10px] text-cool-gray">{e.ts}</span>
                </div>
                <p className="mt-0.5 text-[12.5px] leading-relaxed text-cool-gray">{e.detail}</p>
              </div>
            </li>
          </Fragment>
        );
      })}
    </ol>
  );
}
