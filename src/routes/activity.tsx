import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/ironmind/AppShell";
import { Card } from "@/components/ironmind/Primitives";
import { Timeline } from "@/components/ironmind/Timeline";
import { activity } from "@/components/ironmind/data";

export const Route = createFileRoute("/activity")({
  component: ActivityPage,
});

function ActivityPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Activity"
        title="A trail of every AI decision."
        description="Chronological record of received emails, analyses, drafts, approvals, and sends."
      />
      <div className="grid grid-cols-1 gap-6 px-8 py-6 lg:grid-cols-[1fr_360px]">
        <Card title="Today" subtitle="Descending chronological order">
          <Timeline events={[...activity, ...activity].slice(0, 12)} />
        </Card>

        <div className="space-y-4">
          <Card title="Summary" padded>
            <ul className="space-y-3 text-sm">
              {[
                ["Received", 148, "text-warm-white"],
                ["Analyzed", 144, "text-teal"],
                ["Drafted", 46, "text-teal"],
                ["Approved", 34, "text-emerald"],
                ["Sent", 34, "text-emerald"],
                ["Ignored", 62, "text-cool-gray"],
              ].map(([label, val, cls]) => (
                <li key={label as string} className="flex items-center justify-between">
                  <span className="text-cool-gray">{label as string}</span>
                  <span className={`font-mono tabular-nums ${cls}`}>{val as number}</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card title="Latency" subtitle="p50 / p95 today">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-[10px] uppercase tracking-[0.16em] text-cool-gray">p50</div>
                <div className="mt-1 font-display text-3xl text-warm-white">0.9<span className="text-cool-gray text-lg">s</span></div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.16em] text-cool-gray">p95</div>
                <div className="mt-1 font-display text-3xl text-warm-white">1.8<span className="text-cool-gray text-lg">s</span></div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
