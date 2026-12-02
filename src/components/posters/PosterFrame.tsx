import type { ReactNode } from "react";
import { TiltCard } from "@/components/ui/TiltCard";
import { useI18n } from "@/i18n/I18nProvider";

interface PosterFrameProps {
  n: number;
  name: string;
  hint: string;
  className?: string;
  children: ReactNode;
}

/**
 * Общая рамка цифрового постера: номер, угловые метки музейной экспозиции,
 * подпись-подсказка и 3D-наклон.
 * Внутри рамки включён container query (cqw), поэтому типографика постера масштабируется вместе с ним.
 */
export function PosterFrame({ n, name, hint, className, children }: PosterFrameProps) {
  const { t } = useI18n();
  return (
    <TiltCard className={className} max={5}>
      <figure
        aria-label={`${t.posters.label} 0${n}: ${name}`}
        className="absolute inset-0 m-0 overflow-hidden rounded-[1.75rem] border border-white/12 bg-[#070707] [container-type:inline-size]"
      >
        {children}

        {/* Угловые метки */}
        {["left-3 top-3 border-l border-t", "right-3 top-3 border-r border-t", "bottom-3 left-3 border-b border-l", "bottom-3 right-3 border-b border-r"].map(
          (c) => (
            <span key={c} aria-hidden="true" className={`pointer-events-none absolute z-10 h-3 w-3 border-white/40 ${c}`} />
          )
        )}

        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-between px-6 pt-5 font-mono text-[10px] uppercase tracking-[0.25em] text-ash-2">
          <span>
            {t.posters.label} 0{n}
          </span>
          <span>0{n} / 04</span>
        </div>

        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-6 pb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-ash-2">
          {hint}
        </figcaption>
      </figure>
    </TiltCard>
  );
}
