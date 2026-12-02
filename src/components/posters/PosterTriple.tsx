import { useState } from "react";
import { fmt, useI18n } from "@/i18n/I18nProvider";

/** Фоновые «арт-объекты» для каждого слова. Видны только у раскрытой панели. */
function DreamArt({ open }: { open: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-700" style={{ opacity: open ? 1 : 0 }}>
      <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full" style={{ background: "radial-gradient(circle, rgba(255,255,255,.22), transparent 65%)" }} />
      {Array.from({ length: 14 }, (_, i) => (
        <span
          key={i}
          className="absolute bottom-6 block rounded-full bg-white"
          style={{
            left: `${6 + ((i * 37) % 88)}%`,
            width: i % 3 === 0 ? 4 : 2,
            height: i % 3 === 0 ? 4 : 2,
            animation: `rise ${4 + (i % 5)}s ease-out ${i * 0.45}s infinite`,
            boxShadow: "0 0 10px #fff",
          }}
        />
      ))}
    </div>
  );
}

function DesignArt({ open }: { open: boolean }) {
  const shape = "absolute border border-white/60 transition-all duration-1000 ease-out";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute right-[12%] top-[18%] h-32 w-32 sm:h-44 sm:w-44">
        <span className={`${shape} inset-0 rounded-full`} style={{ transform: open ? "scale(1)" : "scale(0.2)", opacity: open ? 1 : 0 }} />
        <span className={`${shape} inset-4`} style={{ transform: open ? "rotate(45deg)" : "rotate(0deg) scale(0.4)", opacity: open ? 1 : 0 }} />
        <span className={`${shape} inset-10 rounded-full border-dashed`} style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", opacity: open ? 1 : 0 }} />
        <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_14px_#fff]" style={{ opacity: open ? 1 : 0 }} />
      </div>
      <div className="grid-bg absolute inset-0 transition-opacity duration-700" style={{ opacity: open ? 0.7 : 0, backgroundSize: "28px 28px" }} />
    </div>
  );
}

const CODE_LINES = ["const dream = idea();", "const plan = design(dream);", "while (!done) {", "  build(plan);", "  learn();", "}"];

function DevelopArt({ open }: { open: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute right-5 top-14 hidden font-mono text-[11px] leading-5 text-white/55 sm:block sm:text-xs">
        {CODE_LINES.map((line, i) => (
          <div
            key={line}
            className="whitespace-pre transition-all duration-700"
            style={{ opacity: open ? 1 : 0, transform: open ? "none" : "translateX(16px)", transitionDelay: open ? `${300 + i * 110}ms` : "0ms" }}
          >
            {line}
          </div>
        ))}
        <span className="caret" style={{ opacity: open ? 1 : 0 }} />
      </div>
    </div>
  );
}

const ARTS = [DreamArt, DesignArt, DevelopArt];

/**
 * POSTER 04 — DREAM / DESIGN / DEVELOP.
 * Три слова-панели. Выбранная раскрывается: слово «собирается» по буквам, появляется описание
 * и своя графика. Работает по наведению мыши, нажатию, касанию и клавиатуре.
 */
export function PosterTriple() {
  const { t } = useI18n();
  const [open, setOpen] = useState(0);
  const words = t.posters.words;

  return (
    <div className="absolute inset-0 flex flex-col lg:flex-row">
      {words.map((w, i) => {
        const isOpen = open === i;
        const Art = ARTS[i];
        return (
          <button
            key={w.word}
            type="button"
            onClick={() => setOpen(i)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
            aria-expanded={isOpen}
            aria-label={fmt(t.posters.wordLabel, { word: w.word })}
            data-cursor
            className="group relative min-h-0 min-w-0 overflow-hidden border-white/10 text-left transition-[flex-grow,background-color] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] not-last:border-b lg:not-last:border-b-0 lg:not-last:border-r"
            style={{
              flexGrow: isOpen ? 3.4 : 1,
              flexBasis: 0,
              backgroundColor: isOpen ? "rgba(255,255,255,0.045)" : "transparent",
            }}
          >
            <Art open={isOpen} />

            <span className="absolute left-5 top-12 z-[1] font-mono text-[11px] tracking-[0.3em] text-ash-2 lg:top-14">
              0{i + 1}
            </span>

            {/* Слово: у закрытой панели на десктопе повёрнуто вертикально */}
            <span
              key={isOpen ? "open" : "closed"}
              className={`absolute z-[1] font-display font-bold uppercase leading-none tracking-tight transition-colors duration-500 ${
                isOpen
                  ? "bottom-[5.5rem] left-5 text-[clamp(2.2rem,10.5vw,4.6rem)] text-snow glow-text sm:bottom-24 sm:left-7 sm:text-[clamp(2.4rem,7vw,4.6rem)]"
                  : "left-5 top-1/2 -translate-y-1/2 text-[clamp(1.4rem,6.5vw,2rem)] text-snow/45 group-hover:text-snow/80 lg:bottom-14 lg:left-1/2 lg:top-auto lg:-translate-x-1/2 lg:translate-y-0 lg:text-[clamp(1.4rem,2.2vw,2.1rem)] lg:[writing-mode:vertical-rl] lg:rotate-180"
              }`}
            >
              {isOpen
                ? w.word.split("").map((ch, k) => (
                    <span key={k} className="poster-word-letter" style={{ animationDelay: `${k * 60}ms` }}>
                      {ch}
                    </span>
                  ))
                : w.word}
            </span>

            <span
              className="absolute inset-x-5 bottom-14 z-[1] max-w-md text-sm leading-relaxed text-mist transition-all duration-700 sm:inset-x-7 sm:bottom-14"
              style={{
                opacity: isOpen ? 1 : 0,
                transform: isOpen ? "none" : "translateY(14px)",
                transitionDelay: isOpen ? "350ms" : "0ms",
              }}
            >
              {w.text}
            </span>
          </button>
        );
      })}
    </div>
  );
}
