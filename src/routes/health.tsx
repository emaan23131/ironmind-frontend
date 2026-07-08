import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/ironmind/AppShell";
import { Card } from "@/components/ironmind/Primitives";
import { Sparkline } from "@/components/ironmind/Charts";
import { Database, Mail, Sparkles, Zap, ShieldCheck, Clock } from "lucide-react";

export const Route = createFileRoute("/health")({
  component: HealthPage,
});

const services = [
  { name: "Database",        status: "Connected", icon: Database,    tone: "emerald", meta: "PostgreSQL · us-east-1" },
  { name: "Gmail",           status: "Connected", icon: Mail,        tone: "emerald", meta: "alex@ironmind.ai · OAuth healthy" },
  { name: "Gemini 1.5 Pro",  status: "Online",    icon: Sparkles,    tone: "emerald", meta: "primary · 940ms avg" },
  { name: "Groq Llama 3.1",  status: "Standby",   icon: Zap,         tone: "teal",    meta: "fallback · 320ms cold" },
  { name: "Fallback policy", status: "Healthy",   icon: ShieldCheck, tone: "emerald", meta: "retries: 3 · circuit: closed" },
  { name: "Inbox sync",      status: "Live",      icon: Clock,       tone: "emerald", meta: "last sync 12s ago" },
];

const toneMap: Record<string, string> = {
  emerald: "text-emerald bg-emerald-soft border-emerald/25",
  teal: "text-teal bg-teal-soft border-teal/25",
};

function HealthPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="System Health"
        title="All systems nominal."
        description="Live status of every service IronMind depends on. Uptime this month: 99.98%."
        actions={
          <span className="inline-flex items-center gap-2 rounded-lg border border-emerald/25 bg-emerald-soft px-3 py-1.5 text-xs text-emerald">
            <span className="size-1.5 rounded-full bg-emerald pulse-dot" /> Operational
          </span>
        }
      />
      <div className="space-y-6 px-8 py-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.name} className="rounded-2xl border border-hairline bg-[color:var(--surface)] p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-lg border border-hairline bg-[color:var(--surface-2)]">
                      <Icon className="size-4 text-warm-white" strokeWidth={1.75} />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-warm-white">{s.name}</div>
                      <div className="text-[11px] text-cool-gray">{s.meta}</div>
                    </div>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] ${toneMap[s.tone]}`}>
                    <span className="size-1.5 rounded-full bg-current" />
                    {s.status}
                  </span>
                </div>
                <div className="mt-4">
                  <Sparkline data={[10,12,11,14,13,15,14,16,15,17,16,18]} />
                </div>
              </div>
            );
          })}
        </div>

        <Card title="Current queue" subtitle="Live orchestrator queue depth by stage">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              ["Read", 2],
              ["Analyze", 1],
              ["Draft", 1],
              ["Awaiting", 12],
            ].map(([l, v]) => (
              <div key={l as string} className="rounded-xl border border-hairline bg-[color:var(--surface-2)]/60 p-4">
                <div className="text-[10px] uppercase tracking-[0.16em] text-cool-gray">{l as string}</div>
                <div className="mt-1 font-display text-3xl text-warm-white">{v as number}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Recent incidents" subtitle="Last 30 days">
          <div className="py-6 text-center">
            <div className="mx-auto flex size-10 items-center justify-center rounded-full bg-emerald-soft text-emerald">
              <ShieldCheck className="size-5" />
            </div>
            <div className="mt-3 text-sm text-warm-white">No incidents in the last 30 days.</div>
            <div className="text-[12px] text-cool-gray">Fallback policy has not been triggered.</div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
