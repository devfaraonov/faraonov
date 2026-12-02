import { useEffect, useMemo, useRef } from "react";
import { useMotionPrefs } from "@/context/MotionProvider";
import { useInView } from "@/hooks/useInView";

const GLYPHS = ["0", "1", "{", "}", "<", ">", ";", "=", "+", "*", "/", "#", "∞", "λ", "π", "Σ", "Δ", "?", "!", "&", "%", "$"];
const COLS = 9;
const ROWS = 12;
const pick = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

/**
 * POSTER 03 — NEVER STOP LEARNING.
 * Сетка из символов, которые постоянно меняются сами, а под курсором вспыхивают.
 * Обновление идёт напрямую через DOM (без перерисовок React) и одним интервалом,
 * который работает, только пока постер виден.
 */
export function PosterLearn() {
  const { calm, lite } = useMotionPrefs();
  const [wrapRef, inView] = useInView<HTMLDivElement>("40px");
  const cells = useRef<Array<HTMLSpanElement | null>>([]);
  const hot = useRef<Map<number, number>>(new Map());
  const initial = useMemo(() => Array.from({ length: COLS * ROWS }, pick), []);

  const flash = (i: number, ttl: number) => {
    const el = cells.current[i];
    if (!el) return;
    el.textContent = pick();
    if (calm) return;
    el.classList.add("hot");
    hot.current.set(i, performance.now() + ttl);
  };

  useEffect(() => {
    if (calm || !inView) return;
    const map = hot.current;
    const id = window.setInterval(() => {
      const now = performance.now();
      // гасим подсветку у ячеек, у которых вышел срок
      map.forEach((until, i) => {
        if (until <= now) {
          cells.current[i]?.classList.remove("hot");
          map.delete(i);
        }
      });
      // несколько случайных ячеек оживают сами
      const n = lite ? 2 : 4;
      for (let k = 0; k < n; k++) flash(Math.floor(Math.random() * COLS * ROWS), 700);
    }, 160);
    return () => {
      window.clearInterval(id);
      map.forEach((_, i) => cells.current[i]?.classList.remove("hot"));
      map.clear();
    };
    // flash зависит только от calm, который уже в deps
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [calm, inView, lite]);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const c = Math.floor(((e.clientX - rect.left) / rect.width) * COLS);
    const r = Math.floor(((e.clientY - rect.top) / rect.height) * ROWS);
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        const rr = r + dr;
        const cc = c + dc;
        if (rr >= 0 && rr < ROWS && cc >= 0 && cc < COLS && (dr === 0 || dc === 0)) flash(rr * COLS + cc, 900);
      }
    }
  };

  return (
    <div ref={wrapRef} className="absolute inset-0 overflow-hidden" onPointerMove={onMove} style={{ touchAction: "pan-y" }}>
      <div
        aria-hidden="true"
        data-cursor
        className="absolute inset-0 grid px-5 pb-12 pt-12 font-mono text-[3.6cqw] text-white/20"
        style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)`, gridTemplateRows: `repeat(${ROWS}, 1fr)` }}
      >
        {initial.map((g, i) => (
          <span
            key={i}
            ref={(el) => {
              cells.current[i] = el;
            }}
            className="sym-cell grid place-items-center"
          >
            {g}
          </span>
        ))}
      </div>

      {/* Диагональный световой переход */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -inset-y-10 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent"
          style={{ animation: "sheen 7s var(--ease-in-out-quart) infinite" }}
        />
      </div>

      <div className="pointer-events-none absolute inset-0 grid place-items-center">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-1/2 h-[46%] -translate-y-1/2"
          style={{ background: "radial-gradient(ellipse at center, rgba(7,7,7,0.92) 30%, transparent 72%)" }}
        />
        <div className="relative text-center font-display font-bold uppercase leading-none">
          <span className="mb-3 block font-mono text-[3.4cqw] font-medium tracking-[0.5em] text-snow">Never stop</span>
          <span className="text-sweep block text-[13.5cqw] tracking-tight">Learning</span>
          <span className="mt-2 block font-mono text-[6cqw] text-ash-2" style={{ animation: "float-y 5s ease-in-out infinite" }}>
            ∞
          </span>
        </div>
      </div>
    </div>
  );
}
