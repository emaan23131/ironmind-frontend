import { useEffect, useState } from "react";
import { Radar, Cpu, MailOpen } from "lucide-react";
import api from "@/lib/api";

type Activity = {
  id: string;
  sender_name?: string;
  sender?: string;
  subject: string;
  decision: string;
  status: string;
};

export function LiveFeed() {
  const [items, setItems] = useState<Activity[]>([]);

  useEffect(() => {
    loadFeed();

    const interval = setInterval(() => {
      loadFeed();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  async function loadFeed() {
    try {
      const res = await api.get("/activity");
      setItems(res.data);
    } catch (error) {
      console.error("Failed to load activity:", error);
    }
  }

  return (
    <div className="space-y-2">
      {items.length === 0 ? (
        <div className="rounded-lg border border-hairline bg-[color:var(--surface-2)]/60 p-4 text-center text-cool-gray">
          No recent activity.
        </div>
      ) : (
        items.map((item, idx) => (
          <div
            key={item.id}
            className="fade-up flex items-start gap-3 rounded-lg border border-hairline bg-[color:var(--surface-2)]/60 px-3 py-2"
          >
            <span className="mt-1.5 flex size-1.5 shrink-0 items-center justify-center">
              <span className="size-1.5 rounded-full bg-emerald pulse-dot" />
            </span>

            <div className="min-w-0 flex-1">
              <div className="truncate text-[12.5px] text-warm-white">
                {(item.sender_name || item.sender || "Unknown Sender")} • {item.subject}
              </div>

              <div className="mt-1 flex items-center gap-2 text-[10px] text-cool-gray">
                <Radar className="size-3" />
                <span>{item.decision}</span>

                <span>·</span>

                <Cpu className="size-3" />
                <span>{item.status}</span>

                <span>·</span>

                <MailOpen className="size-3" />
                <span>Gmail</span>
              </div>
            </div>

            <span className="font-mono text-[10px] text-cool-gray">
              {idx === 0 ? "now" : `${idx * 5}s`}
            </span>
          </div>
        ))
      )}
    </div>
  );
}