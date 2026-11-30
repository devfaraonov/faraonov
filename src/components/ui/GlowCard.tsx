import type { HTMLAttributes, PointerEvent } from "react";
import { cn } from "@/utils/cn";

/** Surface whose spotlight follows the pointer (updates CSS vars — no re-renders). */
export function GlowCard({ className, onPointerMove, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
    onPointerMove?.(e);
  };
  return <div onPointerMove={handleMove} className={cn("glow-card glass", className)} {...rest} />;
}
