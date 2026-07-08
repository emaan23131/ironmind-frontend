import { CheckCircle2, Pencil, X, ChevronRight, Cpu, Timer } from "lucide-react";
import { Avatar } from "./Avatar";
import { PriorityBadge, CategoryBadge, DecisionBadge, StatusBadge, NeedsReplyBadge } from "./Badges";
import { ConfidenceBar } from "./ConfidenceBar";
import type { EmailItem } from "./data";

export function ApprovalCard({
  email,
  onOpen,
  onApprove,
  onReject,
  onEdit,
}: {
  email: EmailItem;
  onOpen?: (e: EmailItem) => void;
  onApprove?: (e: EmailItem) => void;
  onReject?: (e: EmailItem) => void;
  onEdit?: (e: EmailItem) => void;
}) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-hairline bg-[color:var(--surface)] transition-all hover:border-hairline-strong hover:shadow-[0_1px_0_rgba(255,255,255,0.03)_inset,0_20px_40px_-20px_rgba(0,0,0,0.5)]">
      {/* Priority rail */}
      <div
        className="absolute left-0 top-0 h-full w-[3px]"
        style={{
          background:
            email.priority === "critical" ? "var(--crimson)" :
            email.priority === "high" ? "var(--amber)" :
            email.priority === "normal" ? "var(--emerald)" : "var(--teal)",
          opacity: 0.7,
        }}
      />

      <div className="grid grid-cols-1 gap-0 lg:grid-cols-[1.15fr_1fr]">
        {/* Left */}
        <div className="p-5 lg:p-6">
          <div className="flex items-start gap-3">
            <Avatar name={email.senderName} initials={email.senderInitials} size={40} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="truncate text-sm font-medium text-warm-white">{email.senderName}</span>
                <span className="truncate text-xs text-cool-gray">· {email.senderEmail}</span>
              </div>
              <div className="mt-0.5 flex items-center gap-2 text-[11px] text-cool-gray">
                <span>{email.processedRelative}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1"><Cpu className="size-3" /> {email.model}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1 font-mono"><Timer className="size-3" /> {(email.processingMs / 1000).toFixed(2)}s</span>
              </div>
            </div>
            <StatusBadge value={email.status} />
          </div>

          <h3 className="mt-4 text-[15px] font-medium leading-snug text-warm-white text-balance">
            {email.subject}
          </h3>

          <div className="mt-3 rounded-lg border border-hairline bg-[color:var(--surface-2)]/60 p-3">
            <div className="mb-1.5 text-[10px] uppercase tracking-[0.16em] text-cool-gray">Original excerpt</div>
            <p className="line-clamp-2 text-[13px] leading-relaxed text-cool-gray">
              {email.original}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            <PriorityBadge value={email.priority} />
            <CategoryBadge value={email.category} />
            <DecisionBadge value={email.decision} />
            <NeedsReplyBadge value={email.needsReply} />
          </div>
        </div>

        {/* Right */}
        <div className="border-hairline p-5 lg:border-l lg:p-6">
          <div className="mb-3">
            <div className="mb-1 text-[10px] uppercase tracking-[0.16em] text-cool-gray">AI Summary</div>
            <p className="text-[13px] leading-relaxed text-warm-white">{email.summary}</p>
          </div>

          <div className="mb-4">
            <div className="mb-1.5 text-[10px] uppercase tracking-[0.16em] text-cool-gray">Decision reasoning</div>
            <ul className="space-y-1">
              {email.reasoning.map((r) => (
                <li key={r} className="flex items-start gap-2 text-[12px] leading-relaxed text-cool-gray">
                  <span className="mt-1.5 size-1 shrink-0 rounded-full bg-emerald" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <ConfidenceBar value={email.confidence} />

          {email.replyBody && (
            <div className="mt-4 rounded-lg border border-emerald/20 bg-emerald-soft/60 p-3">
              <div className="mb-1 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.16em] text-emerald">Suggested reply</span>
                <span className="text-[10px] text-cool-gray">{email.replySubject}</span>
              </div>
              <p className="line-clamp-3 text-[12.5px] leading-relaxed text-warm-white/90 whitespace-pre-line">
                {email.replyBody}
              </p>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
  onClick={() => onApprove?.(email)}
  className="inline-flex items-center gap-1.5 rounded-md bg-emerald px-3 py-1.5 text-xs font-medium text-[#0F1115] transition-transform hover:-translate-y-px"
>
  <CheckCircle2 className="size-3.5" />
  Approve
  <kbd className="ml-1 rounded bg-black/20 px-1 font-mono text-[9px]">A</kbd>
</button>
            <button
  onClick={() => onEdit?.(email)}
  className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-[color:var(--surface-2)] px-3 py-1.5 text-xs text-warm-white transition-colors hover:border-hairline-strong"
>
              <Pencil className="size-3.5" /> Edit reply
              <kbd className="ml-1 rounded bg-white/5 px-1 font-mono text-[9px]">E</kbd>
            </button>
           <button
  onClick={() => onReject?.(email)}
  className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-[color:var(--surface-2)] px-3 py-1.5 text-xs text-cool-gray transition-colors hover:text-warm-white"
>
              <X className="size-3.5" /> Reject
              <kbd className="ml-1 rounded bg-white/5 px-1 font-mono text-[9px]">R</kbd>
            </button>
            <button
              onClick={() => onOpen?.(email)}
              className="ml-auto inline-flex items-center gap-1 text-xs text-cool-gray transition-colors hover:text-warm-white"
            >
              Details <ChevronRight className="size-3.5" />
              <kbd className="ml-0.5 rounded border border-hairline px-1 font-mono text-[9px]">O</kbd>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
