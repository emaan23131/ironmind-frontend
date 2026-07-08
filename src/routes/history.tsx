import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AppShell, PageHeader } from "@/components/ironmind/AppShell";
import { ApprovalCard } from "@/components/ironmind/ApprovalCard";
import api from "@/lib/api";
import { mapApprovalEmail } from "@/lib/emailMapper";

export const Route = createFileRoute("/history")({
  component: HistoryPage,
});

function HistoryPage() {
  const [emails, setEmails] = useState<any[]>([]);

  useEffect(() => {
    async function loadHistory() {
      try {
        const response = await api.get("/history");
        setEmails(response.data.map(mapApprovalEmail));
      } catch (err) {
        console.error(err);
      }
    }

    loadHistory();
  }, []);

  return (
    <AppShell>
      <PageHeader
        eyebrow={`${emails.length} processed emails`}
        title="Approval History"
        description="Every email that has been replied to or rejected."
      />

      <div className="px-8 py-6 space-y-4">
        {emails.map((email) => (
          <ApprovalCard
            key={email.id}
            email={email}
          />
        ))}
      </div>
    </AppShell>
  );
}