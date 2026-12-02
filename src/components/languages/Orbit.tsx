import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { LANGUAGES } from "@/data/languages";
import { fmt, useI18n } from "@/i18n/I18nProvider";

interface OrbitProps {
  activeIndex: number;
  onSelect: (index: number) => void;
  onStep: (delta: number) => void;
}

const STEP = 360 / LANGUAGES.length;
const SWING = { duration: 1.1, ease: [0.65, 0, 0.35, 1] as [number, number, number, number] };

/**
 * Орбита из 11 языков. Выбранный язык всегда «приезжает» в верхнюю точку:
 * кольцо поворачивается по кратчайшему пути, а узлы вращаются в обратную сторону,
 * поэтому подписи остаются ровными.
 */
export function Orbit({ activeIndex, onSelect, onStep }: OrbitProps) {
  const { t } = useI18n();
  const [angle, setAngle] = useState(0);
  const active = LANGUAGES[activeIndex];

  useEffect(() => {
    const target = -activeIndex * STEP;
    // Кратчайшая дельта в диапазоне [-180, 180), чтобы кольцо не крутилось «в обход»
    setAngle((prev) => prev + ((((target - prev) % 360) + 540) % 360) - 180);
  }, [activeIndex]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      onStep(1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      onStep(-1);
    }
  };

  return (
    <div className="orbit-wrap">
      <div className="orbit" role="group" aria-label={t.languages.orbitLabel} onKeyDown={onKeyDown}>
        {/* Декоративные кольца */}
        <div aria-hidden="true" className="orbit-ring border border-white/15" />
        <div
          aria-hidden="true"
          className="absolute inset-[24%] rounded-full border border-dashed border-white/20"
          style={{ animation: "spin-slow 50s linear infinite" }}
        >
          <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_14px_#fff]" />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-[34%] rounded-full border border-white/10"
          style={{ animation: "spin-rev 38s linear infinite" }}
        >
          <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-white/70" />
        </div>

        {/* Центр: название активного языка */}
        <div className="pointer-events-none absolute inset-[27%] grid place-items-center rounded-full text-center">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="px-1"
          >
            <span className="block font-mono text-[10px] uppercase tracking-[0.3em] text-ash-2">
              {String(activeIndex + 1).padStart(2, "0")} / {LANGUAGES.length}
            </span>
            <span className="glow-text mt-1 block font-display text-[clamp(1.2rem,7cqw,2.4rem)] font-bold leading-tight text-snow">
              {active.name}
            </span>
            <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.25em] text-ash">
              {t.languages.exploring}
            </span>
          </motion.div>
        </div>

        {/* Вращающееся кольцо с узлами */}
        <motion.div className="absolute inset-0" animate={{ rotate: angle }} transition={SWING}>
          {LANGUAGES.map((item, i) => {
            const base = i * STEP;
            const isActive = i === activeIndex;
            const name = item.name;
            return (
              <div
                key={item.id}
                className="absolute left-1/2 top-1/2 h-0 w-0"
                style={{ transform: `rotate(${base}deg) translateY(calc(var(--r) * -1))` }}
              >
                <motion.div
                  className="orbit-node absolute -translate-x-1/2 -translate-y-1/2"
                  animate={{ rotate: -(base + angle) }}
                  transition={SWING}
                >
                  <button
                    type="button"
                    onClick={() => onSelect(i)}
                    aria-pressed={isActive}
                    aria-label={fmt(t.languages.select, { name })}
                    title={name}
                    className={`relative grid h-full w-full place-items-center rounded-full border font-mono text-[10px] font-bold uppercase tracking-tight transition-all duration-500 sm:text-xs ${
                      isActive
                        ? "z-10 scale-[1.18] border-white bg-snow text-ink shadow-[0_0_34px_rgba(255,255,255,0.75)]"
                        : "border-white/20 bg-ink-2/90 text-mist hover:scale-110 hover:border-white/70 hover:shadow-[0_0_22px_rgba(255,255,255,0.3)]"
                    }`}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border border-white"
                        style={{ animation: "pulse-ring 2.2s ease-out infinite" }}
                      />
                    )}
                    {item.short}
                  </button>
                </motion.div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
