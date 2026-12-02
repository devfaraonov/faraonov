import { useId, type ReactNode } from "react";

interface TooltipProps {
  label: string;
  children: ReactNode;
  className?: string;
}

/**
 * Подсказка, которая работает и с мышью, и с клавиатурой, и с касанием
 * (показывается при hover и при фокусе внутри).
 */
export function Tooltip({ label, children, className }: TooltipProps) {
  const id = useId();
  return (
    <span className={`group/tip relative inline-flex ${className ?? ""}`}>
      <span tabIndex={0} aria-describedby={id} className="inline-flex cursor-help rounded outline-offset-4">
        {children}
      </span>
      <span
        id={id}
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-40 mb-3 w-max max-w-[16rem] -translate-x-1/2 translate-y-1 rounded-lg border border-white/15 bg-ink-2/95 px-3 py-2 text-center text-xs leading-snug text-mist opacity-0 shadow-[0_0_30px_rgba(255,255,255,0.08)] transition duration-200 group-hover/tip:translate-y-0 group-hover/tip:opacity-100 group-focus-within/tip:translate-y-0 group-focus-within/tip:opacity-100"
      >
        {label}
      </span>
    </span>
  );
}
