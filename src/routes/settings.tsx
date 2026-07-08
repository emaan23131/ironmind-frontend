import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/ironmind/AppShell";
import { Card } from "@/components/ironmind/Primitives";
import { LogOut, Mail, Sparkles, Bell, Palette, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
});

function Row({ icon: Icon, title, description, control }: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  description: string;
  control: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-4 border-b border-hairline px-5 py-4 last:border-b-0">
      <div className="flex size-9 items-center justify-center rounded-lg border border-hairline bg-[color:var(--surface-2)]">
        <Icon className="size-4 text-warm-white" strokeWidth={1.75} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-sm text-warm-white">{title}</div>
        <div className="text-[12px] text-cool-gray">{description}</div>
      </div>
      {control}
    </div>
  );
}

function Toggle({ initial = true }: { initial?: boolean }) {
  const [on, setOn] = useState(initial);
  return (
    <button
      onClick={() => setOn(!on)}
      className={cn(
        "relative h-6 w-11 rounded-full border border-hairline transition-colors",
        on ? "bg-emerald" : "bg-[color:var(--surface-3)]",
      )}
    >
      <span className={cn("absolute top-0.5 size-4 rounded-full bg-white transition-transform", on ? "translate-x-5" : "translate-x-0.5")} />
    </button>
  );
}

function SettingsPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Settings"
        title="Configure your assistant."
        description="Fine-tune how IronMind reads, decides, and acts on your behalf."
      />
      <div className="grid grid-cols-1 gap-6 px-8 py-6 lg:grid-cols-[240px_1fr]">
        <nav className="space-y-1 text-sm">
          {["Connected accounts","AI model","Approval rules","Auto-reply rules","Notifications","Appearance","Danger zone"].map((s, i) => (
            <button key={s} className={cn("block w-full rounded-lg px-3 py-2 text-left transition-colors", i === 0 ? "bg-[color:var(--surface)] text-warm-white" : "text-cool-gray hover:text-warm-white")}>
              {s}
            </button>
          ))}
        </nav>

        <div className="space-y-6">
          <Card title="Connected accounts" subtitle="External services IronMind is authorized to use" padded={false}>
            <Row
              icon={Mail}
              title="Gmail — alex@ironmind.ai"
              description="Read & send · connected 42 days ago"
              control={<button className="rounded-md border border-hairline px-3 py-1.5 text-xs text-cool-gray hover:text-warm-white">Manage</button>}
            />
            <Row
              icon={Sparkles}
              title="Gemini 1.5 Pro"
              description="Primary reasoning model"
              control={<span className="rounded-md border border-emerald/25 bg-emerald-soft px-2 py-0.5 text-[11px] text-emerald">Active</span>}
            />
            <Row
              icon={Sparkles}
              title="Groq Llama 3.1 70B"
              description="Fallback · low-latency drafts"
              control={<span className="rounded-md border border-hairline px-2 py-0.5 text-[11px] text-cool-gray">Standby</span>}
            />
          </Card>

          <Card title="Approval rules" subtitle="When IronMind should ask for human confirmation" padded={false}>
            <Row icon={ShieldCheck} title="Always require approval for financial threads"
                 description="Detected via keywords · counterparties · attachments"
                 control={<Toggle />} />
            <Row icon={ShieldCheck} title="Require approval below 85% confidence"
                 description="Prevents auto-send of ambiguous drafts"
                 control={<Toggle />} />
            <Row icon={ShieldCheck} title="Require approval for new senders"
                 description="First-time senders always go to the queue"
                 control={<Toggle initial={false} />} />
          </Card>

          <Card title="Notifications" subtitle="How you're alerted when action is needed" padded={false}>
            <Row icon={Bell} title="Critical priority — instant"
                 description="Push + email · quiet hours ignored"
                 control={<Toggle />} />
            <Row icon={Bell} title="High priority — batched hourly"
                 description="Digest during working hours only"
                 control={<Toggle />} />
            <Row icon={Palette} title="Weekly summary"
                 description="Every Monday 8:00 AM local"
                 control={<Toggle />} />
          </Card>

          <Card title="Danger zone" padded={false}>
            <Row
              icon={LogOut}
              title="Sign out of all sessions"
              description="You will need to re-authorize Gmail on next login"
              control={<button className="rounded-md border border-crimson/30 bg-crimson-soft px-3 py-1.5 text-xs text-[color:var(--crimson)] hover:brightness-110">Sign out</button>}
            />
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
