import { createFileRoute } from "@tanstack/react-router";
import { AppShell, PageHeader } from "@/components/ironmind/AppShell";
import { Avatar } from "@/components/ironmind/Avatar";
import { PriorityBadge, CategoryBadge, DecisionBadge, StatusBadge } from "@/components/ironmind/Badges";
import { emails } from "@/components/ironmind/data";
import { CheckCircle2, Pencil, X, ExternalLink } from "lucide-react";

export const Route = createFileRoute("/inbox")({
  component: InboxPage,
});

function InboxPage() {
  return (
    <AppShell>
      <PageHeader
        eyebrow="Inbox"
        title="Everything IronMind has seen."
        description="A structured view of processed messages. Hover any row for quick actions."
      />

      <div className="px-8 py-6">
        <div className="overflow-hidden rounded-2xl border border-hairline bg-[color:var(--surface)]">
          <table className="w-full text-sm">
            <thead className="border-b border-hairline text-[11px] uppercase tracking-[0.14em] text-cool-gray">
              <tr>
                <th className="px-5 py-3 text-left font-medium">Sender</th>
                <th className="px-5 py-3 text-left font-medium">Subject & summary</th>
                <th className="px-5 py-3 text-left font-medium">Priority</th>
                <th className="px-5 py-3 text-left font-medium">Category</th>
                <th className="px-5 py-3 text-left font-medium">Decision</th>
                <th className="px-5 py-3 text-left font-medium">Status</th>
                <th className="px-5 py-3 text-right font-medium">Confidence</th>
                <th className="px-5 py-3 text-right font-medium">Processed</th>
                <th className="px-3 py-3" />
              </tr>
            </thead>
            <tbody>
              {emails.map((e) => (
                <tr key={e.id} className="group border-b border-hairline last:border-b-0 transition-colors hover:bg-[color:var(--surface-2)]/60">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <Avatar name={e.senderName} initials={e.senderInitials} size={30} />
                      <div className="min-w-0">
                        <div className="truncate text-sm text-warm-white">{e.senderName}</div>
                        <div className="truncate text-[11px] text-cool-gray">{e.senderEmail}</div>
                      </div>
                    </div>
                  </td>
                  <td className="max-w-[420px] px-5 py-3.5">
                    <div className="truncate text-sm text-warm-white">{e.subject}</div>
                    <div className="truncate text-[12px] text-cool-gray">{e.summary}</div>
                  </td>
                  <td className="px-5 py-3.5"><PriorityBadge value={e.priority} /></td>
                  <td className="px-5 py-3.5"><CategoryBadge value={e.category} /></td>
                  <td className="px-5 py-3.5"><DecisionBadge value={e.decision} /></td>
                  <td className="px-5 py-3.5"><StatusBadge value={e.status} /></td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-2">
                      <div className="h-1 w-16 overflow-hidden rounded-full bg-[color:var(--surface-3)]">
                        <div className={`h-full ${e.confidence >= 85 ? "bg-emerald" : e.confidence >= 65 ? "bg-[color:var(--amber)]" : "bg-[color:var(--crimson)]"}`} style={{ width: `${e.confidence}%` }} />
                      </div>
                      <span className="font-mono text-[11px] tabular-nums text-warm-white">{e.confidence}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-right font-mono text-[11px] text-cool-gray">{e.processedRelative}</td>
                  <td className="px-3 py-3.5">
                    <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                      <button className="rounded p-1.5 text-emerald hover:bg-emerald-soft" title="Approve"><CheckCircle2 className="size-4" /></button>
                      <button className="rounded p-1.5 text-cool-gray hover:bg-[color:var(--surface-3)] hover:text-warm-white" title="Edit"><Pencil className="size-4" /></button>
                      <button className="rounded p-1.5 text-cool-gray hover:bg-crimson-soft hover:text-[color:var(--crimson)]" title="Reject"><X className="size-4" /></button>
                      <button className="rounded p-1.5 text-cool-gray hover:bg-[color:var(--surface-3)] hover:text-warm-white" title="Open"><ExternalLink className="size-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}
