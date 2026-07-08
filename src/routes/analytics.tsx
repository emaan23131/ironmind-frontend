import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/ironmind/AppShell";
import { Card, Stat } from "@/components/ironmind/Primitives";
import { Donut, Legend, BarChart, HBar } from "@/components/ironmind/Charts";
import {
  categoryDistribution, priorityDistribution, decisionDistribution, dailyVolume, kpis,
} from "@/components/ironmind/data";

export const Route = createFileRoute("/analytics")({
  component: AnalyticsPage,
});

function AnalyticsPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Analytics"
        title="How IronMind performs."
        description="Meaningful charts only. Every number here answers a question about the AI's behavior."
      />

      <div className="space-y-6 px-8 py-6">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <Stat label="Auto-reply rate"    value={`${kpis.autoReplyRate}%`} trend={{ value: "+4%", direction: "up" }} hint="target 60%" accent="emerald" />
          <Stat label="Approval rate"      value={`${kpis.approvalRate}%`}  trend={{ value: "+1%", direction: "up" }} hint="of drafts" accent="teal" />
          <Stat label="Ignored rate"       value="42%"                       trend={{ value: "+3%", direction: "up" }} hint="of total volume" accent="neutral" />
          <Stat label="Avg processing"     value={`${(kpis.avgProcessMs/1000).toFixed(2)}s`} trend={{ value: "-8%", direction: "down" }} hint="lower is better" accent="teal" />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card title="Category distribution" subtitle="Where emails come from">
            <HBar items={categoryDistribution} />
          </Card>
          <Card title="Priority distribution" subtitle="Signal from the noise">
            <div className="flex items-center gap-6">
              <Donut data={priorityDistribution} centerValue={148} centerLabel="Total" size={150} />
              <div className="flex-1"><Legend data={priorityDistribution} /></div>
            </div>
          </Card>
          <Card title="Decision distribution" subtitle="How IronMind acted">
            <div className="flex items-center gap-6">
              <Donut data={decisionDistribution} centerValue="61%" centerLabel="Auto" size={150} />
              <div className="flex-1"><Legend data={decisionDistribution} /></div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <Card title="Daily volume" subtitle="Last 14 days">
            <BarChart data={dailyVolume} height={200} />
          </Card>
          <Card title="Weekly trend" subtitle="Auto-reply share climbing steadily">
            <BarChart data={[48, 51, 54, 55, 57, 59, 61]} labels={["W1","W2","W3","W4","W5","W6","W7"]} height={200} />
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
