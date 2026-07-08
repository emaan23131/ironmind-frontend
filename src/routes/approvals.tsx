import EditReplyModal from "../components/ironmind/EditReplyModal";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AppShell, PageHeader } from "@/components/ironmind/AppShell";
import { ApprovalCard } from "@/components/ironmind/ApprovalCard";
import api from "@/lib/api";
import { mapApprovalEmail } from "@/lib/emailMapper";
import { Filter, SlidersHorizontal, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/approvals")({
  component: ApprovalsPage,
});

const FILTERS = [
  "All",
  "Critical",
  "High",
  "Financial",
  "Meetings",
  "Vendor",
  "Internal",
];

function ApprovalsPage() {
  const [active, setActive] = useState("All");
  const [emails, setEmails] = useState<any[]>([]);
  const [editingEmail, setEditingEmail] = useState<any>(null);
  const [modalOpen, setModalOpen] = useState(false);

 useEffect(() => {
  async function loadApprovals() {
    try {
      const response = await api.get("/approval");
      setEmails(response.data.map(mapApprovalEmail));
    } catch (error) {
      console.error("Failed to load approvals:", error);
    }
  }

  // Load approvals immediately
  loadApprovals();

  // Refresh every 5 seconds
  const interval = setInterval(() => {
    loadApprovals();
  }, 5000);

  // Stop refreshing when leaving the page
  return () => clearInterval(interval);
}, []);
  async function handleApprove(email: any) {
    try {
      await api.post(`/approval/${email.id}/approve`);

      setEmails((prev) => prev.filter((e) => e.id !== email.id));

      alert("Reply sent successfully.");
    } catch (err) {
      console.error(err);
      alert("Failed to send reply.");
    }
  }

  async function handleReject(email: any) {
    try {
      await api.post(`/approval/${email.id}/reject`);

      setEmails((prev) => prev.filter((e) => e.id !== email.id));

      alert("Email rejected.");
    } catch (err) {
      console.error(err);
      alert("Failed to reject email.");
    }
  }
  async function handleSave(subject: string, body: string) {
  if (!editingEmail) return;

  try {
    await api.put(`/approval/${editingEmail.id}`, {
      reply_subject: subject,
      reply_body: body,
    });

    setEmails((prev) =>
      prev.map((e) =>
        e.id === editingEmail.id
          ? {
              ...e,
              replySubject: subject,
              replyBody: body,
            }
          : e
      )
    );

    setModalOpen(false);
    setEditingEmail(null);

    alert("Reply updated successfully.");
  } catch (err) {
    console.error(err);
    alert("Failed to update reply.");
  }
}

  function handleEdit(email: any) {
  setEditingEmail(email);
  setModalOpen(true);
}
async function handleSaveReply(subject: string, body: string) {
  try {
    await api.put(`/approval/${editingEmail.id}`, {
      reply_subject: subject,
      reply_body: body,
    });

    setEmails((prev) =>
      prev.map((email) =>
        email.id === editingEmail.id
          ? {
              ...email,
              replySubject: subject,
              replyBody: body,
            }
          : email
      )
    );

    setModalOpen(false);
    setEditingEmail(null);

    alert("Reply updated successfully.");
  } catch (err) {
    console.error(err);
    alert("Failed to update reply.");
  }
}

  const pending = emails;

  return (
    <AppShell>
      <PageHeader
        eyebrow={`${pending.length} awaiting you`}
        title="Approval queue"
        description="Every message here has been read, understood, and drafted by IronMind. You are the final signal."
        actions={
          <>
            <button className="inline-flex items-center gap-1.5 rounded-lg border border-hairline bg-[color:var(--surface)] px-3 py-2 text-xs text-cool-gray hover:text-warm-white">
              <SlidersHorizontal className="size-3.5" />
              Rules
            </button>

            <button className="inline-flex items-center gap-1.5 rounded-lg bg-emerald px-3 py-2 text-xs font-medium text-[#0F1115]">
              <ShieldCheck className="size-3.5" />
              Approve all safe
            </button>
          </>
        }
      />

      <div className="px-8 py-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 rounded-lg border border-hairline bg-[color:var(--surface)] p-1">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={cn(
                  "rounded-md px-2.5 py-1.5 text-xs transition-colors",
                  active === f
                    ? "bg-[color:var(--surface-3)] text-warm-white"
                    : "text-cool-gray hover:text-warm-white"
                )}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs text-cool-gray">
            <Filter className="size-3.5" />
            <span>Sorted by priority · confidence</span>
          </div>
        </div>

        <div className="space-y-4">
          {pending.map((e) => (
            <ApprovalCard
              key={e.id}
              email={e}
              onApprove={handleApprove}
              onReject={handleReject}
              onEdit={handleEdit}
            />
          ))}
        </div>
      </div>
      <EditReplyModal
       open={modalOpen}
       email={editingEmail}
        onClose={() => {
          setModalOpen(false);
          setEditingEmail(null);
  }}
  onSave={handleSaveReply}
/>
    </AppShell>
  );
}