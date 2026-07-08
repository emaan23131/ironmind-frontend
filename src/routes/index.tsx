import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/ironmind/AppShell";
import { Card, Stat } from "@/components/ironmind/Primitives";
import { Donut, Legend, BarChart, HBar, Sparkline } from "@/components/ironmind/Charts";
import { LiveFeed } from "@/components/ironmind/LiveFeed";
import { Timeline } from "@/components/ironmind/Timeline";
import { PriorityBadge, DecisionBadge, StatusBadge } from "@/components/ironmind/Badges";
import { Avatar } from "@/components/ironmind/Avatar";
import { ArrowRight, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import api from "@/lib/api";
import { mapApprovalEmail } from "@/lib/emailMapper";
export const Route = createFileRoute("/")({
  component: DashboardPage,
});

function DashboardPage() {
  const [dashboard, setDashboard] = useState<any>(null);
  const [analytics, setAnalytics] = useState<any>(null);
  useEffect(() => {
    async function loadDashboard() {
     try {
      const res = await api.get("/dashboard");
      const analyticsRes = await api.get("/analytics");

      setAnalytics(analyticsRes.data);
      setDashboard({
        ...res.data,
        recent: res.data.recent.map(mapApprovalEmail),
      });
    } catch (err) {
      console.error(err);
    }
  }

  loadDashboard();
}, []);
if (!dashboard || !analytics) {
  return (
    <AppShell>
      <div className="p-10 text-white">
        Loading IronMind...
      </div>
    </AppShell>
  );
}
if (!dashboard) {
  return (
    <AppShell>
      <div className="p-10 text-white">
        Loading dashboard...
      </div>
    </AppShell>
  );
}
  return (
    <AppShell>
      <PageHeader
        eyebrow="Monday · July 6, 2026"
        title="Good morning."
        description={`IronMind has processed ${dashboard.kpis.todaysInbox} emails, sent ${dashboard.kpis.repliesSent} replies automatically, and has ${dashboard.kpis.waitingApproval} emails waiting for your approval.`}
        actions={
          <>
            <button className="rounded-lg border border-hairline bg-[color:var(--surface)] px-3 py-2 text-xs text-cool-gray transition-colors hover:text-warm-white">
              Last 24 hours
            </button>
            <button
  onClick={async () => {
    try {
      await api.post("/sync");

      const dashboardRes = await api.get("/dashboard");
      const analyticsRes = await api.get("/analytics");

      setAnalytics(analyticsRes.data);

      setDashboard({
        ...dashboardRes.data,
        recent: dashboardRes.data.recent.map(mapApprovalEmail),
      });

      alert("Inbox synced successfully!");
    } catch (err) {
      console.error(err);
      alert("Inbox sync failed.");
    }
  }}
  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald px-3 py-2 text-xs font-medium text-[#0F1115]"
>
  <Zap className="size-3.5" />
  Run inbox sync
</button>
          </>
        }
      />

      <div className="space-y-6 px-8 py-6">
        {/* KPI row */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
          <Stat label="Today's inbox"     value={dashboard.kpis.todaysInbox}    trend={{ value: "+14%", direction: "up" }}   hint="vs 7-day average" accent="teal" />
          <Stat label="Waiting approval"   value={dashboard.kpis.waitingApproval} trend={{ value: "+3",   direction: "up" }}   hint="requires human"    accent="amber" />
          <Stat label="Replies sent"       value={dashboard.kpis.repliesSent}    trend={{ value: "+22%", direction: "up" }}   hint="61% autonomous"    accent="emerald" />
          <Stat label="Ignored safely"     value={dashboard.kpis.ignored}        trend={{ value: "+8",   direction: "up" }}   hint="rule-matched"      accent="neutral" />
          <Stat label="Queue size"         value={dashboard.kpis.queue}         trend={{ value: "0",    direction: "flat" }} hint="all healthy"       accent="teal" />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Recent AI decisions */}
          <Card
            title="Recent AI decisions"
            subtitle="The last seven decisions IronMind has made on your behalf"
            className="lg:col-span-2"
            padded={false}
            actions={
              <a href="/approvals" className="inline-flex items-center gap-1 text-xs text-cool-gray hover:text-warm-white">
                Open approval queue <ArrowRight className="size-3.5" />
              </a>
            }
          >
            <ul className="divide-y divide-hairline">
              {dashboard.recent.map((e:any) => (
                <li key={e.id} className="grid grid-cols-[auto_1fr_auto] items-center gap-4 px-5 py-3.5 transition-colors hover:bg-[color:var(--surface-2)]/60">
                  <Avatar name={e.senderName} initials={e.senderInitials} size={32} />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm text-warm-white">{e.senderName}</span>
                      <span className="truncate text-[11px] text-cool-gray">· {e.senderEmail}</span>
                    </div>
                    <div className="truncate text-[12.5px] text-cool-gray">{e.subject}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <PriorityBadge value={e.priority} />
                    <DecisionBadge value={e.decision} />
                    <StatusBadge value={e.status} />
                    <span className="hidden font-mono text-[10px] text-cool-gray xl:inline">{e.processedRelative}</span>
                  </div>
                </li>
              ))}
            </ul>
          </Card>

          {/* Live processing feed */}
          <Card
            title="Live processing feed"
            subtitle="Streaming events from the orchestrator"
            actions={
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-emerald">
                <span className="size-1.5 rounded-full bg-emerald pulse-dot" /> Live
              </span>
            }
          >
            <LiveFeed />
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">

  <Card title="Priority distribution" subtitle="Last 24 hours">
    <div className="flex items-center gap-6">
      <Donut
        data={analytics.priority}
        centerValue={dashboard.kpis.todaysInbox}
        centerLabel="Emails"
        size={150}
      />

      <div className="flex-1">
        <Legend data={analytics.priority} />
      </div>
    </div>
  </Card>

  <Card title="Decision distribution" subtitle="How IronMind acted">
    <div className="flex items-center gap-6">
      <Donut
        data={analytics.decisions}
        centerValue={`${dashboard.kpis.autoReplyRate}%`}
        centerLabel="Auto-reply"
        size={150}
      />

      <div className="flex-1">
        <Legend data={analytics.decisions} />
      </div>
    </div>
  </Card>

  <Card title="Category distribution" subtitle="Where volume comes from">
    <HBar items={analytics.categories} />
  </Card>

  <Card
    title="Daily volume"
    subtitle="Last 14 days"
    actions={
      <span className="font-mono text-[10px] text-cool-gray">
        avg 116
      </span>
    }
  >
    <BarChart
      data={[]}
      height={150}
      labels={[
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "Today",
      ]}
    />
  </Card>

</div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card
            title="Approval distribution"
            subtitle="How you've handled AI drafts this week"
            className="lg:col-span-2"
          >
            <div className="grid grid-cols-3 gap-4">
              <div>
                <div className="text-[10px] uppercase tracking-[0.16em] text-cool-gray">Approved</div>
                <div className="mt-1 font-display text-3xl text-warm-white">92<span className="text-cool-gray text-lg">%</span></div>
                <Sparkline data={[80,82,85,84,88,90,92]} className="mt-2" />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.16em] text-cool-gray">Edited then sent</div>
                <div className="mt-1 font-display text-3xl text-warm-white">6<span className="text-cool-gray text-lg">%</span></div>
                <Sparkline data={[10,9,8,8,7,6,6]} className="mt-2" />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.16em] text-cool-gray">Rejected</div>
                <div className="mt-1 font-display text-3xl text-warm-white">2<span className="text-cool-gray text-lg">%</span></div>
                <Sparkline data={[4,3,3,3,2,2,2]} className="mt-2" />
              </div>
            </div>
            <div className="mt-6 rounded-lg border border-hairline bg-[color:var(--surface-2)]/60 p-4 text-[12.5px] leading-relaxed text-cool-gray">
              <span className="text-warm-white">IronMind is calibrated.</span> 92% of drafts are approved unchanged. Confidence
              threshold for auto-send has held at 85% for 21 days.
            </div>
          </Card>

          <Card
  title="Today's timeline"
  subtitle="Chronological AI activity"
>
  <Timeline events={dashboard.activity} />
</Card>
        </div>
      </div>
    </AppShell>
  );
}
