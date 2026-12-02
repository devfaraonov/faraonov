import { ArrowUp } from "lucide-react";
import { LogoMark } from "@/components/ui/LogoMark";
import { Magnetic } from "@/components/ui/Magnetic";
import { SITE } from "@/config/site";
import { useMotionPrefs } from "@/context/MotionProvider";
import { useClock } from "@/hooks/useClock";
import { useI18n } from "@/i18n/I18nProvider";
import { scrollToSection } from "@/lib/scroll";

export function Footer() {
  const { t } = useI18n();
  const { calm } = useMotionPrefs();
  const time = useClock();
  // Год считается автоматически — обновлять вручную не нужно
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 overflow-hidden border-t border-white/10 bg-ink/70 backdrop-blur-sm">
      {/* Гигантская контурная подпись */}
      <div
        aria-hidden="true"
        className="text-outline pointer-events-none select-none whitespace-nowrap pt-8 text-center font-display text-[clamp(3rem,17vw,15rem)] font-bold leading-none opacity-25"
      >
        {SITE.nickname}
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-10 pt-8 sm:px-8">
        <p className="mx-auto mb-10 max-w-2xl text-center font-mono text-sm text-ash-2 sm:text-base">
          <span className="text-ash">$ echo </span>
          <span className="text-snow">"{SITE.motto}"</span>
        </p>

        <div className="flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-6 sm:flex-row">
          <div className="flex items-center gap-3 text-sm text-ash-2">
            <LogoMark size={22} />
            <p>
              © {year} <span className="font-semibold text-snow">{SITE.nickname}</span>. {t.footer.rights}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 font-mono text-xs text-ash-2">
            <span className="flex items-center gap-2">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span
                  className="absolute inset-0 rounded-full bg-snow"
                  style={{ animation: "pulse-ring 2.4s ease-out infinite" }}
                />
                <span className="relative h-2 w-2 rounded-full bg-snow shadow-[0_0_10px_#fff]" />
              </span>
              {t.footer.status}
            </span>
            <span>
              {t.footer.localTime} · <time className="text-snow">{time}</time>
            </span>
            <Magnetic strength={0.4}>
              <button
                type="button"
                onClick={() => scrollToSection("top", calm)}
                className="flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-snow transition hover:border-white/50 hover:bg-white/5"
              >
                <ArrowUp size={14} aria-hidden="true" />
                {t.footer.top}
              </button>
            </Magnetic>
          </div>
        </div>
      </div>
    </footer>
  );
}
