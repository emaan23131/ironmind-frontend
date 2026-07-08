import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/ironmind/AppShell";
import { Card } from "@/components/ironmind/Primitives";
import { LiveFeed } from "@/components/ironmind/LiveFeed";
import { Timeline } from "@/components/ironmind/Timeline";
import { activity, kpis } from "@/components/ironmind/data";
import { Radar } from "lucide-react";

export const Route = createFileRoute("/mission-control")({
  component: MissionControlPage,
});

const STAGES = [
  { label: "Reading",    value: 148, done: true },
  { label: "Analyzing",  value: 144, done: true },
  { label: "Summarizing",value: 140, done: true },
  { label: "Drafting",   value: 46,  done: false, active: true },
  { label: "Awaiting",   value: 12,  done: false },
  { label: "Sending",    value: 34,  done: false },
];

function MissionControlPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Mission Control"
        title="The AI is at work."
        description="Every email that enters your inbox flows through this pipeline. Watch it read, understand, decide, and act — in real time."
        actions={
          <span className="inline-flex items-center gap-2 rounded-lg border border-emerald/25 bg-emerald-soft px-3 py-1.5 text-xs text-emerald">
            <span className="size-1.5 rounded-full bg-emerald pulse-dot" /> Orchestrator online
          </span>
        }
      />

      <div className="space-y-6 px-8 py-6">
        {/* Pipeline */}
        <Card title="Processing pipeline" subtitle="6 stages · gemini-1.5-pro · groq fallback standby">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            {STAGES.map((s, i) => (
              <div key={s.label} className="relative overflow-hidden rounded-xl border border-hairline bg-[color:var(--surface-2)]/60 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-cool-gray">Stage {i + 1}</span>
                  {s.active && <span className="size-1.5 rounded-full bg-emerald pulse-dot" />}
                </div>
                <div className="mt-2 text-sm font-medium text-warm-white">{s.label}</div>
                <div className="mt-1 font-mono text-2xl text-warm-white tabular-nums">{s.value}</div>
                <div className="mt-3 h-0.5 w-full overflow-hidden rounded-full bg-[color:var(--surface-3)]">
                  <div
                    className={s.active ? "h-full shimmer bg-emerald/60" : s.done ? "h-full bg-emerald" : "h-full bg-cool-gray/20"}
                    style={{ width: s.done ? "100%" : s.active ? "62%" : "0%" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
          <Card
            title="Now processing"
            subtitle="Streaming orchestrator events"
            actions={<span className="font-mono text-[10px] text-cool-gray">avg {kpis.avgProcessMs}ms</span>}
          >
            <LiveFeed />
          </Card>

          <Card title="Active email" subtitle="Rebecca Chen · Meridian VC">
            <div className="space-y-4">
              <div className="rounded-xl border border-hairline bg-[color:var(--surface-2)]/60 p-4">
                <div className="text-[11px] uppercase tracking-[0.16em] text-cool-gray">Subject</div>
                <div className="mt-1 text-sm text-warm-white">Term sheet — Series B lead, need signature by Thursday</div>
              </div>

              <div>
                <div className="mb-2 text-[10px] uppercase tracking-[0.18em] text-cool-gray">Live reasoning</div>
                <ol className="space-y-2 text-[12.5px]">
                  {[
                    { t: "Detected executive sender", done: true },
                    { t: "Financial context — term sheet", done: true },
                    { t: "Extracted deadline: Thursday EOD", done: true },
                    { t: "Confidence held above 90% threshold", done: true },
                    { t: "Drafting response in professional register", done: false, active: true },
                    { t: "Queueing for human approval", done: false },
                  ].map((r, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className={`size-1.5 rounded-full ${r.done ? "bg-emerald" : r.active ? "bg-emerald pulse-dot" : "bg-cool-gray/40"}`} />
                      <span className={r.done ? "text-cool-gray line-through decoration-cool-gray/40" : r.active ? "text-warm-white" : "text-cool-gray"}>
                        {r.t}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="hairline-t pt-3 text-[11px] text-cool-gray">
                <Radar className="mr-1 inline size-3" /> Trace ID <span className="font-mono text-warm-white">trace_9821</span>
              </div>
            </div>
          </Card>
        </div>

        <Card title="Session timeline" subtitle="Everything IronMind has done this hour">
          <Timeline events={activity} />
        </Card>
      </div>
    </AppShell>
  );
}
