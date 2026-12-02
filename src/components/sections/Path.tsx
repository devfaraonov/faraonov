import { animate, AnimatePresence, motion } from "framer-motion";
import { Flag, Sparkles } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE } from "@/config/site";
import { useMotionPrefs } from "@/context/MotionProvider";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { fmt, useI18n } from "@/i18n/I18nProvider";

interface PathShape {
  width: number;
  height: number;
  d: string;
  x0: number;
  x1: number;
}

/** Две формы пути: широкая для десктопа и вытянутая для телефонов (чтобы точка оставалась крупной). */
const SHAPES: Record<"wide" | "narrow", PathShape> = {
  wide: {
    width: 1000,
    height: 240,
    d: "M 30 200 C 140 200, 170 110, 290 120 S 440 205, 540 160 S 680 60, 790 95 S 900 40, 970 38",
    x0: 30,
    x1: 970,
  },
  narrow: {
    width: 400,
    height: 300,
    d: "M 24 270 C 70 270, 80 190, 130 195 S 190 255, 230 215 S 290 120, 330 140 S 372 70, 376 40",
    x0: 24,
    x1: 376,
  },
};

/**
 * Предрасчёт 101 точки вдоль пути. Точка выбирается по координате X,
 * поэтому маркер на кривой всегда находится строго над ползунком.
 */
function samplePath(shape: PathShape): Array<{ x: number; y: number }> {
  const svgNs = "http://www.w3.org/2000/svg";
  const path = document.createElementNS(svgNs, "path");
  path.setAttribute("d", shape.d);
  const total = path.getTotalLength();
  return Array.from({ length: 101 }, (_, k) => {
    const targetX = shape.x0 + ((shape.x1 - shape.x0) * k) / 100;
    let lo = 0;
    let hi = total;
    for (let i = 0; i < 24; i++) {
      const mid = (lo + hi) / 2;
      if (path.getPointAtLength(mid).x < targetX) lo = mid;
      else hi = mid;
    }
    const pt = path.getPointAtLength(hi);
    return { x: pt.x, y: pt.y };
  });
}

const STATUS_KEYS = {
  base: "statusBase",
  ongoing: "statusOngoing",
  next: "statusNext",
  goal: "statusGoal",
} as const;

export function Path() {
  const { t } = useI18n();
  const { calm } = useMotionPrefs();
  const narrow = useMediaQuery("(max-width: 639px)");
  const shape = narrow ? SHAPES.narrow : SHAPES.wide;
  const points = useMemo(() => samplePath(shape), [shape]);

  const [progress, setProgress] = useState(0);
  const [touched, setTouched] = useState(false);
  const anim = useRef<ReturnType<typeof animate> | null>(null);

  useEffect(() => () => anim.current?.stop(), []);

  const steps = t.path.steps;
  const thresholds = steps.map((_, i) => (i / (steps.length - 1)) * 100);
  const currentStep = thresholds.reduce((acc, th, i) => (progress >= th - 0.01 ? i : acc), 0);
  const reached = progress >= 100;
  const dot = points[Math.round(progress)];

  const goTo = (target: number) => {
    setTouched(true);
    anim.current?.stop();
    if (calm) {
      setProgress(target);
      return;
    }
    anim.current = animate(progress, target, {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setProgress(v),
    });
  };

  const motto = SITE.motto;
  const chars = motto.split("");

  return (
    <section id="path" aria-labelledby="path-title" className="relative z-10 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="path-title"
          index={t.path.index}
          eyebrow={t.path.eyebrow}
          title={t.path.title}
          intro={t.path.intro}
        />

        <Reveal>
          <div className="glass relative overflow-hidden rounded-3xl px-4 pb-6 pt-8 sm:px-8 sm:pb-8">
            <div aria-hidden="true" className="dots-bg pointer-events-none absolute inset-0 opacity-40" />

            {/* Интерактивный путь: невидимый range поверх SVG, поэтому тянуть можно прямо за точку */}
            <div className="relative mx-auto max-w-4xl">
              <div className="relative has-[:focus-visible]:rounded-xl has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-white">
                <svg
                  viewBox={`0 0 ${shape.width} ${shape.height}`}
                  className="block h-auto w-full overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <filter id="path-glow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="4" result="b" />
                      <feMerge>
                        <feMergeNode in="b" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  {/* Базовая пунктирная линия */}
                  <path d={shape.d} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" />
                  {/* Пройденная часть пути */}
                  <path
                    d={shape.d}
                    fill="none"
                    stroke="#fff"
                    strokeWidth="3"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={1 - progress / 100}
                    filter="url(#path-glow)"
                    style={{ strokeDashoffset: 1 - progress / 100 }}
                  />
                  {/* Вехи пути */}
                  {thresholds.map((th, i) => {
                    const pt = points[Math.round(th)];
                    const lit = progress >= th - 0.01;
                    return (
                      <g key={i}>
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={i === thresholds.length - 1 ? 9 : 6}
                          fill={lit ? "#fff" : "#050505"}
                          stroke={lit ? "#fff" : "rgba(255,255,255,0.45)"}
                          strokeWidth="2"
                          style={{ transition: "fill .4s, stroke .4s", filter: lit ? "drop-shadow(0 0 8px #fff)" : "none" }}
                        />
                        {i === thresholds.length - 1 && reached && (
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r="9"
                            fill="none"
                            stroke="#fff"
                            strokeWidth="2"
                            style={{ transformOrigin: `${pt.x}px ${pt.y}px`, animation: "pulse-ring 1.8s ease-out infinite" }}
                          />
                        )}
                      </g>
                    );
                  })}
                  {/* Движущаяся точка-ручка */}
                  <g style={{ transform: `translate(${dot.x}px, ${dot.y}px)` }}>
                    {!touched && (
                      <circle r="16" fill="none" stroke="#fff" strokeWidth="2" style={{ animation: "pulse-ring 1.8s ease-out infinite" }} />
                    )}
                    <circle r="13" fill="#050505" stroke="#fff" strokeWidth="2.5" style={{ filter: "drop-shadow(0 0 12px rgba(255,255,255,.9))" }} />
                    <circle r="4.5" fill="#fff" />
                  </g>
                </svg>

                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={Math.round(progress)}
                  onChange={(e) => {
                    anim.current?.stop();
                    setTouched(true);
                    const v = Number(e.target.value);
                    // у самого края ползунок физически не доходит до 100 — «примагничиваем» к цели
                    setProgress(v >= 98 ? 100 : v);
                  }}
                  aria-label={t.path.sliderLabel}
                  aria-valuetext={`${Math.round(progress)}% — ${steps[currentStep].title}`}
                  data-cursor
                  className="path-slider absolute inset-0 h-full w-full cursor-grab opacity-0"
                />

                {!touched && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute font-mono text-[10px] uppercase tracking-[0.3em] text-snow sm:text-xs"
                    style={{
                      left: `${(dot.x / shape.width) * 100}%`,
                      top: `${(dot.y / shape.height) * 100 - (narrow ? 11 : 16)}%`,
                      transform: "translateX(-10%)",
                    }}
                  >
                    {t.path.drag} →
                  </span>
                )}
              </div>

              <div className="mt-2 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.25em] text-ash-2">
                <span>{t.path.start}</span>
                <span className="text-snow" aria-hidden="true">
                  {String(Math.round(progress)).padStart(3, "0")}%
                </span>
                <span className="flex items-center gap-1.5">
                  {t.path.dream}
                  <Flag size={12} aria-hidden="true" />
                </span>
              </div>
            </div>

            {/* Девиз «загорается» по мере прохождения пути */}
            <p className="relative mx-auto mt-8 max-w-4xl text-center font-mono text-[clamp(1rem,3.2vw,1.9rem)] leading-snug">
              <span className="sr-only-text">{motto}</span>
              <span aria-hidden="true">
                {chars.map((ch, i) => {
                  const lit = ((i + 1) / chars.length) * 100 <= progress + 0.001;
                  return (
                    <span
                      key={i}
                      className="transition-[color,text-shadow] duration-300"
                      style={{
                        color: lit ? "#fff" : "rgba(255,255,255,0.18)",
                        textShadow: lit ? "0 0 18px rgba(255,255,255,0.55)" : "none",
                      }}
                    >
                      {ch}
                    </span>
                  );
                })}
              </span>
            </p>

            <div className="relative mt-5 flex min-h-8 justify-center" aria-live="polite">
              <AnimatePresence>
                {reached && (
                  <motion.p
                    initial={{ opacity: 0, y: 12, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-4 py-1.5 text-sm text-snow shadow-[0_0_40px_rgba(255,255,255,0.25)]"
                  >
                    <Sparkles size={15} aria-hidden="true" />
                    {t.path.reached}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        {/* Этапы направления развития (без выдуманных дат) */}
        <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {steps.map((step, i) => {
            const lit = progress >= thresholds[i] - 0.01;
            const isCurrent = i === currentStep;
            const statusKey = STATUS_KEYS[step.status as keyof typeof STATUS_KEYS];
            return (
              <li key={step.title}>
                <Reveal delay={i * 0.06} y={20} className="h-full">
                  <button
                    type="button"
                    onClick={() => goTo(thresholds[i])}
                    aria-label={fmt(t.path.stepLabel, { n: i + 1, title: step.title })}
                    aria-current={isCurrent ? "step" : undefined}
                    className={`group relative flex h-full min-h-44 w-full flex-col overflow-hidden rounded-2xl border p-4 text-left transition-all duration-500 ${
                      isCurrent
                        ? "border-white/60 bg-white/[0.08] shadow-[0_0_44px_rgba(255,255,255,0.16)]"
                        : lit
                          ? "border-white/25 bg-white/[0.04]"
                          : "border-white/10 bg-white/[0.015] hover:border-white/30"
                    }`}
                  >
                    <span className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em]">
                      <span className={lit ? "text-snow" : "text-ash"}>0{i + 1}</span>
                      <span className={`rounded-full border px-2 py-0.5 ${lit ? "border-white/40 text-snow" : "border-white/10 text-ash"}`}>
                        {t.path[statusKey]}
                      </span>
                    </span>
                    <span className={`mt-5 font-display text-base font-semibold leading-tight transition-colors ${lit ? "text-snow" : "text-ash-2"}`}>
                      {step.title}
                    </span>
                    <span className="mt-2 text-[13px] leading-relaxed text-ash-2">{step.text}</span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-px origin-left bg-white transition-transform duration-700"
                      style={{ transform: `scaleX(${lit ? 1 : 0})` }}
                    />
                  </button>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
