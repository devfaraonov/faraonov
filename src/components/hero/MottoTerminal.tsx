import { RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { SITE } from "@/config/site";
import { useMotionPrefs } from "@/context/MotionProvider";
import { useI18n } from "@/i18n/I18nProvider";

type Phase = "idle" | "typing" | "holding" | "erasing";

/**
 * Девиз в окне терминала: печатается посимвольно с курсором,
 * держится пару секунд, стирается и печатается снова.
 * Всегда активен только ОДИН таймер (цепочка setTimeout), он очищается при размонтировании.
 * В спокойном режиме текст показывается целиком без анимации.
 */
export function MottoTerminal() {
  const { t } = useI18n();
  const { calm } = useMotionPrefs();
  const full = SITE.motto;
  const [len, setLen] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");

  useEffect(() => {
    if (calm) return;
    let id: number;
    if (phase === "idle") {
      id = window.setTimeout(() => setPhase("typing"), 1500);
    } else if (phase === "typing") {
      if (len < full.length) {
        id = window.setTimeout(() => setLen((l) => l + 1), 42 + Math.random() * 50);
      } else {
        id = window.setTimeout(() => setPhase("holding"), 0);
      }
    } else if (phase === "holding") {
      id = window.setTimeout(() => setPhase("erasing"), 6500);
    } else if (len > 0) {
      id = window.setTimeout(() => setLen((l) => l - 1), 16);
    } else {
      id = window.setTimeout(() => setPhase("typing"), 700);
    }
    return () => window.clearTimeout(id);
  }, [phase, len, calm, full.length]);

  const replay = () => {
    setLen(0);
    setPhase("typing");
  };

  const shown = calm ? full : full.slice(0, len);

  return (
    <figure
      className="neon-frame glass relative mx-auto w-full max-w-3xl overflow-hidden rounded-2xl text-left shadow-[0_0_80px_rgba(255,255,255,0.06)]"
      aria-label={t.hero.mottoLabel}
    >
      <div className="flex items-center justify-between border-b border-white/10 bg-black/30 px-4 py-2.5">
        <div className="flex items-center gap-3">
          <span className="flex gap-1.5" aria-hidden="true">
            <i className="h-2.5 w-2.5 rounded-full bg-white/80" />
            <i className="h-2.5 w-2.5 rounded-full bg-white/40" />
            <i className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </span>
          <figcaption className="font-mono text-[11px] uppercase tracking-[0.22em] text-ash-2">
            ~/dream — {t.hero.mottoLabel.toLowerCase()}
          </figcaption>
        </div>
        <button
          type="button"
          onClick={replay}
          aria-label={t.hero.replay}
          title={t.hero.replay}
          className="grid h-9 w-9 place-items-center rounded-full text-ash-2 transition hover:bg-white/10 hover:text-snow"
        >
          <RotateCcw size={15} aria-hidden="true" />
        </button>
      </div>

      <div className="px-5 py-6 sm:px-8 sm:py-8">
        <p className="font-mono text-[clamp(1.05rem,3.7vw,2.15rem)] leading-snug text-snow glow-text">
          <span className="sr-only-text">{full}</span>
          <span aria-hidden="true" className="relative block">
            {/* Невидимая копия резервирует место, чтобы блок не прыгал при печати */}
            <span className="invisible block">
              <span>$ </span>"{full}"
            </span>
            <span className="absolute inset-0 block">
              <span className="text-ash-2">$ </span>
              <span className="text-ash-2">"</span>
              {shown}
              {(calm || len >= full.length) && <span className="text-ash-2">"</span>}
              <span className="caret" />
            </span>
          </span>
        </p>
      </div>
    </figure>
  );
}
