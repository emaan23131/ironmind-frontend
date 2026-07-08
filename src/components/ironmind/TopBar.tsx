import { Bell, Command, Search, Sparkles, Sun, Moon } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function TopBar() {
  const [dark, setDark] = useState(true);
  return (
    <header className="sticky top-0 z-30 hairline-b bg-[color:var(--background)]/80 backdrop-blur-xl">
      <div className="flex h-14 items-center gap-3 px-6">
        {/* Search / Command */}
        <label className="group relative flex h-9 flex-1 max-w-xl items-center gap-2 rounded-lg border border-hairline bg-[color:var(--surface)] px-3 text-sm text-cool-gray transition-colors hover:border-hairline-strong">
          <Search className="size-4" strokeWidth={1.75} />
          <input
            placeholder="Search inbox, threads, decisions…"
            className="flex-1 bg-transparent placeholder:text-cool-gray/70 focus:outline-none"
          />
          <kbd className="hidden items-center gap-1 rounded border border-hairline bg-[color:var(--surface-2)] px-1.5 py-0.5 font-mono text-[10px] text-cool-gray md:inline-flex">
            /
          </kbd>
        </label>

        <button className="hidden items-center gap-1.5 rounded-lg border border-hairline bg-[color:var(--surface)] px-2.5 py-1.5 text-xs text-cool-gray transition-colors hover:text-warm-white md:inline-flex">
          <Command className="size-3.5" />
          <span className="font-mono">⌘K</span>
        </button>

        <div className="ml-auto flex items-center gap-2">
          {/* Gmail account chip */}
          <div className="hidden items-center gap-2 rounded-lg border border-hairline bg-[color:var(--surface)] px-2.5 py-1.5 text-xs md:flex">
            <span className="flex size-4 items-center justify-center rounded-sm bg-white/95 text-[9px] font-bold text-[#EA4335]">M</span>
            <span className="text-warm-white">alex@ironmind.ai</span>
            <span className="size-1.5 rounded-full bg-emerald" />
          </div>

          {/* AI provider */}
          <div className="hidden items-center gap-1.5 rounded-lg border border-hairline bg-[color:var(--surface)] px-2.5 py-1.5 text-xs md:flex">
            <Sparkles className="size-3.5 text-teal" strokeWidth={1.75} />
            <span className="text-warm-white">Gemini 1.5 Pro</span>
            <span className="text-cool-gray">· Groq standby</span>
          </div>

          <button className="relative flex size-9 items-center justify-center rounded-lg border border-hairline bg-[color:var(--surface)] text-cool-gray transition-colors hover:text-warm-white">
            <Bell className="size-4" strokeWidth={1.75} />
            <span className="absolute right-2 top-2 size-1.5 rounded-full bg-[color:var(--amber)]" />
          </button>

          <button
            onClick={() => setDark((d) => !d)}
            className="flex size-9 items-center justify-center rounded-lg border border-hairline bg-[color:var(--surface)] text-cool-gray transition-colors hover:text-warm-white"
            aria-label="Toggle theme"
          >
            {dark ? <Moon className="size-4" /> : <Sun className="size-4" />}
          </button>

          <button className={cn(
            "flex items-center gap-2 rounded-lg bg-emerald px-3 py-2 text-xs font-medium text-[#0F1115] transition-transform hover:-translate-y-px",
          )}>
            <Sparkles className="size-3.5" strokeWidth={2} />
            Quick command
          </button>

          <div className="ml-1 flex size-9 items-center justify-center rounded-full bg-[color:var(--surface-3)] text-xs font-medium text-warm-white ring-1 ring-white/5">
            AK
          </div>
        </div>
      </div>
    </header>
  );
}
