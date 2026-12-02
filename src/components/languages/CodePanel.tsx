import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { useMemo, type ReactNode } from "react";
import { SITE } from "@/config/site";
import { LANGUAGES } from "@/data/languages";
import { fmt, useI18n } from "@/i18n/I18nProvider";
import { highlight } from "@/lib/highlight";

interface CodePanelProps {
  activeIndex: number;
  /** Автосмена включена пользователем и разрешена (не спокойный режим) */
  autoplay: boolean;
  /** Таймер сейчас идёт (раздел на экране, нет паузы по наведению) */
  running: boolean;
  userPlaying: boolean;
  calm: boolean;
  onToggleAuto: () => void;
  onStep: (delta: number) => void;
  onAdvance: () => void;
}

const btn =
  "grid h-11 w-11 place-items-center rounded-full border border-white/20 text-snow transition hover:border-white/70 hover:bg-white/10 hover:shadow-[0_0_24px_rgba(255,255,255,0.18)]";

export function CodePanel({
  activeIndex,
  autoplay,
  running,
  userPlaying,
  calm,
  onToggleAuto,
  onStep,
  onAdvance,
}: CodePanelProps) {
  const { t, pick } = useI18n();
  const lang = LANGUAGES[activeIndex];
  const lines = useMemo(() => highlight(lang.code, lang.id), [lang]);
  const tags = pick({ ru: lang.tags.ru.join("|"), en: lang.tags.en.join("|") }).split("|");

  let status: ReactNode;
  if (calm) status = t.languages.autoCalm;
  else status = userPlaying ? t.languages.autoOn : t.languages.autoPaused;

  return (
    <div
      role="region"
      aria-label={`${t.languages.editorLabel}: ${lang.name}`}
      className="neon-frame glass relative flex flex-col overflow-hidden rounded-3xl shadow-[0_0_90px_rgba(255,255,255,0.05)]"
    >
      {/* Заголовок окна */}
      <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-black/40 px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex shrink-0 gap-1.5" aria-hidden="true">
            <i className="h-2.5 w-2.5 rounded-full bg-white/80" />
            <i className="h-2.5 w-2.5 rounded-full bg-white/40" />
            <i className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={lang.file}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="truncate font-mono text-xs text-ash-2"
            >
              {lang.file}
            </motion.span>
          </AnimatePresence>
        </div>
        <span className="shrink-0 rounded-full border border-white/20 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-snow">
          {lang.short}
        </span>
      </div>

      {/* Полоса таймера автосмены. Событие окончания анимации и переключает пример — отдельных таймеров нет. */}
      <div className="relative h-[2px] w-full overflow-hidden bg-white/[0.06]" aria-hidden="true">
        {autoplay && (
          <div
            key={activeIndex}
            className="h-full w-full origin-left bg-white shadow-[0_0_10px_#fff]"
            style={{
              animation: `fill-x ${SITE.codeAutoplayMs}ms linear forwards`,
              animationPlayState: running ? "running" : "paused",
            }}
            onAnimationEnd={(e) => e.target === e.currentTarget && onAdvance()}
          />
        )}
      </div>

      {/* Описание + код */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={lang.id}
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -28 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="px-5 pb-4 pt-6 sm:px-7">
            <h3 className="font-display text-2xl font-semibold tracking-tight text-snow sm:text-3xl">{lang.name}</h3>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ash-2">{pick(lang.description)}</p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="tags">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-mist"
                >
                  #{tag}
                </li>
              ))}
            </ul>
          </div>

          <div
            className="code-scroll mx-3 mb-3 min-h-[19.5rem] overflow-x-auto rounded-2xl border border-white/10 bg-black/55 py-4 sm:mx-5 sm:mb-5"
            tabIndex={0}
            aria-label={`${lang.name} — ${t.languages.editorLabel}`}
          >
            <pre className="m-0 w-max min-w-full font-mono text-[12.5px] leading-6 sm:text-[13.5px]">
              <code>
                {lines.map((tokens, i) => (
                  <motion.span
                    key={i}
                    className="code-line pr-5"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + i * 0.03, duration: 0.35 }}
                  >
                    <span aria-hidden="true" className="select-none pl-3 pr-3 text-right text-ash/70">
                      {i + 1}
                    </span>
                    <span className="whitespace-pre">
                      {tokens.length === 0 ? "\u200B" : tokens.map((tok, j) => (
                        <span key={j} className={`tok-${tok.type}`}>
                          {tok.text}
                        </span>
                      ))}
                      {"\n"}
                    </span>
                  </motion.span>
                ))}
              </code>
            </pre>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Терминальная строка и управление */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-black/30 px-4 py-3 sm:px-5">
        <p className="min-w-0 font-mono text-xs text-ash-2" aria-hidden="true">
          <span className="text-snow">$</span> run {lang.file}
          <span className="caret ml-1" />
        </p>

        <div className="flex items-center gap-2">
          <span className="mr-1 hidden font-mono text-[11px] uppercase tracking-widest text-ash sm:inline">
            {status}
          </span>
          <button type="button" onClick={() => onStep(-1)} aria-label={t.languages.prev} className={btn}>
            <SkipBack size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onToggleAuto}
            disabled={calm}
            aria-pressed={userPlaying && !calm}
            aria-label={userPlaying && !calm ? t.languages.pause : t.languages.play}
            title={calm ? t.languages.autoCalm : undefined}
            className={`${btn} disabled:cursor-not-allowed disabled:opacity-40`}
          >
            {userPlaying && !calm ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          </button>
          <button type="button" onClick={() => onStep(1)} aria-label={t.languages.next} className={btn}>
            <SkipForward size={16} aria-hidden="true" />
          </button>
        </div>
        <p className="w-full font-mono text-[11px] uppercase tracking-widest text-ash sm:hidden">{status}</p>
        <p className="sr-only-text" aria-live="polite">
          {fmt(t.languages.counter, { n: activeIndex + 1, total: LANGUAGES.length })}: {lang.name}
        </p>
      </div>
    </div>
  );
}
