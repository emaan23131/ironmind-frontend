import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Radar,
  Inbox,
  Activity,
  BarChart3,
  Server,
  Settings,
  ShieldCheck,
  History,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/mission-control", label: "Mission Control", icon: Radar },
  { to: "/approvals", label: "Approval Queue", icon: ShieldCheck, badge: 12 },

  // NEW
  { to: "/history", label: "History", icon: History },

  { to: "/inbox", label: "Inbox", icon: Inbox },
  { to: "/activity", label: "Activity Timeline", icon: Activity },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/health", label: "System Health", icon: Server },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <aside
      className={cn(
        "sticky top-0 flex h-screen shrink-0 flex-col hairline-r bg-[color:var(--background)]/60 backdrop-blur-sm transition-[width] duration-300",
        collapsed ? "w-[72px]" : "w-[260px]",
      )}
    >
      {/* Brand */}
      <div className={cn("flex items-center gap-3 px-5 py-5", collapsed && "justify-center px-0")}>
        <div className="relative flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-[color:var(--surface-3)] to-[color:var(--surface)] ring-1 ring-white/5">
          <div className="size-3 rounded-sm bg-emerald shadow-[0_0_10px_rgba(63,182,139,0.5)]" />
        </div>

        {!collapsed && (
          <div className="flex flex-col leading-tight">
            <span className="font-display text-lg tracking-tight text-warm-white">
              IronMind
            </span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-cool-gray">
              AI Executive Assistant
            </span>
          </div>
        )}
      </div>

      <div className="px-3">
        <div className="hairline-b" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-0.5 px-3 py-4">
        {!collapsed && (
          <div className="px-2 pb-2 text-[10px] uppercase tracking-[0.18em] text-cool-gray">
            Workspace
          </div>
        )}

        {NAV.map((item) => {
          const active = pathname === item.to;
          const Icon = item.icon;

          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "group relative flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm text-cool-gray transition-colors",
                "hover:bg-[color:var(--surface)] hover:text-warm-white",
                active && "bg-[color:var(--surface)] text-warm-white",
                collapsed && "justify-center px-0"
              )}
            >
              {active && (
                <span className="absolute left-0 top-1/2 h-5 w-[2px] -translate-y-1/2 rounded-r-full bg-emerald" />
              )}

              <Icon className="size-4 shrink-0" strokeWidth={1.75} />

              {!collapsed && (
                <span className="flex-1 truncate">{item.label}</span>
              )}

              {!collapsed && "badge" in item && item.badge ? (
                <span className="rounded-md bg-amber-soft px-1.5 py-0.5 font-mono text-[10px] text-[color:var(--amber)]">
                  {item.badge}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 pb-4">
        {!collapsed && (
          <div className="mb-3 rounded-xl border border-hairline bg-[color:var(--surface)] p-3">
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-emerald pulse-dot" />
              <span className="text-xs text-warm-white">
                All systems nominal
              </span>
            </div>

            <div className="mt-1 text-[11px] text-cool-gray">
              Gmail · Gemini · Groq fallback
            </div>
          </div>
        )}

        <button
          onClick={() => setCollapsed((c) => !c)}
          className={cn(
            "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs text-cool-gray transition-colors hover:bg-[color:var(--surface)] hover:text-warm-white",
            collapsed && "justify-center"
          )}
        >
          {collapsed ? (
            <ChevronsRight className="size-4" />
          ) : (
            <ChevronsLeft className="size-4" />
          )}

          {!collapsed && <span>Collapse sidebar</span>}
        </button>
      </div>
    </aside>
  );
}