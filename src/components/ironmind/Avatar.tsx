import { cn } from "@/lib/utils";

interface Props {
  name: string;
  initials: string;
  size?: number;
  className?: string;
}

// Deterministic hue from name so avatars feel unique but calm.
function hue(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 360;
  return h;
}

export function Avatar({ name, initials, size = 36, className }: Props) {
  const h = hue(name);
  const bg = `oklch(0.28 0.03 ${h})`;
  const fg = `oklch(0.86 0.04 ${h})`;
  return (
    <div
      className={cn("flex items-center justify-center rounded-full font-medium tracking-tight ring-1 ring-white/5", className)}
      style={{ width: size, height: size, background: bg, color: fg, fontSize: size * 0.36 }}
      aria-label={name}
    >
      {initials}
    </div>
  );
}
