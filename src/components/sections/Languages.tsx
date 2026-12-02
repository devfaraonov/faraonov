import { useCallback, useState } from "react";
import { CodePanel } from "@/components/languages/CodePanel";
import { Orbit } from "@/components/languages/Orbit";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useMotionPrefs } from "@/context/MotionProvider";
import { LANGUAGES } from "@/data/languages";
import { useInView } from "@/hooks/useInView";
import { useI18n } from "@/i18n/I18nProvider";

const COUNT = LANGUAGES.length;

/** Плавающие «технические» символы вокруг орбиты — чисто декоративные. */
const SYMBOLS = [
  { s: "{ }", cls: "left-0 top-[8%]", d: "7s" },
  { s: "=>", cls: "right-0 top-[14%]", d: "9s" },
  { s: "</>", cls: "left-[2%] bottom-[10%]", d: "8s" },
  { s: "01", cls: "right-[3%] bottom-[6%]", d: "6s" },
];

export function Languages() {
  const { t } = useI18n();
  const { calm } = useMotionPrefs();
  const [index, setIndex] = useState(0);
  const [userPlaying, setUserPlaying] = useState(true);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [sectionRef, inView] = useInView<HTMLElement>("0px");

  // Автосмена: включена пользователем и не запрещена спокойным режимом
  const autoplay = userPlaying && !calm;
  // Таймер идёт только когда раздел виден и на панель не наведён курсор/клавиатурный фокус
  const running = autoplay && inView && !hoverPaused;

  /** Ручной выбор пользователя — автосмена ставится на паузу, чтобы выбор не «убегал». */
  const select = useCallback((i: number) => {
    setIndex(((i % COUNT) + COUNT) % COUNT);
    setUserPlaying(false);
  }, []);

  const step = useCallback((delta: number) => setIndex((i) => (i + delta + COUNT) % COUNT), []);
  const stepManual = useCallback(
    (delta: number) => {
      step(delta);
      setUserPlaying(false);
    },
    [step]
  );
  const advance = useCallback(() => step(1), [step]);

  return (
    <section
      id="languages"
      ref={sectionRef}
      aria-labelledby="languages-title"
      className="relative z-10 px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="languages-title"
          index={t.languages.index}
          eyebrow={t.languages.eyebrow}
          title={t.languages.title}
          intro={t.languages.intro}
        />

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="relative lg:col-span-5">
            {SYMBOLS.map((sym) => (
              <span
                key={sym.s}
                aria-hidden="true"
                className={`pointer-events-none absolute z-0 hidden font-mono text-sm text-white/25 sm:block ${sym.cls}`}
                style={{ animation: `float-y ${sym.d} ease-in-out infinite` }}
              >
                {sym.s}
              </span>
            ))}
            <Orbit activeIndex={index} onSelect={select} onStep={stepManual} />
          </Reveal>

          <Reveal delay={0.1} className="min-w-0 lg:col-span-7">
            <div
              onPointerEnter={(e) => e.pointerType === "mouse" && setHoverPaused(true)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setHoverPaused(false)}
              onFocus={(e) => e.target.matches(":focus-visible") && setHoverPaused(true)}
              onBlur={() => setHoverPaused(false)}
            >
              <CodePanel
                activeIndex={index}
                autoplay={autoplay}
                running={running}
                userPlaying={userPlaying}
                calm={calm}
                onToggleAuto={() => setUserPlaying((v) => !v)}
                onStep={stepManual}
                onAdvance={advance}
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
