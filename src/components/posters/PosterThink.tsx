import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";

const RING_CODE = "const mind = new Curiosity(); while (alive) { learn(); build(); } // ";
const RING_SYMBOLS = "{ } ( ) [ ] < > / ; = && || => !== 01 10 ";

/**
 * POSTER 01 — THINK IN CODE.
 * Вокруг типографики медленно вращаются кольца с фрагментами кода и геометрические объекты.
 * Нажатие (или Enter) «включает» постер: текст заполняется светом, кольца разгораются.
 */
export function PosterThink() {
  const { t } = useI18n();
  const [on, setOn] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setOn((v) => !v)}
      aria-pressed={on}
      aria-label={t.posters.p1.name}
      data-cursor
      className="group absolute inset-0 grid place-items-center overflow-hidden"
      style={{
        background: `radial-gradient(circle at 50% 50%, rgba(255,255,255,${on ? 0.16 : 0.07}), transparent 62%)`,
        transition: "background 0.8s ease",
      }}
    >
      <div aria-hidden="true" className="dots-bg absolute inset-0 opacity-30" />

      <svg viewBox="0 0 400 400" className="absolute left-1/2 top-1/2 w-[112%] max-w-none -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
        <defs>
          <path id="ring-a" d="M200,200 m-170,0 a170,170 0 1,1 340,0 a170,170 0 1,1 -340,0" />
          <path id="ring-b" d="M200,200 m-132,0 a132,132 0 1,1 264,0 a132,132 0 1,1 -264,0" />
        </defs>

        <g style={{ transformOrigin: "200px 200px", animation: "spin-slow 70s linear infinite" }}>
          <circle cx="200" cy="200" r="182" fill="none" stroke="rgba(255,255,255,0.12)" />
          <text
            className="ring-text"
            fontSize="10.5"
            fill={on ? "#fff" : "rgba(255,255,255,0.5)"}
            style={{ transition: "fill .6s", filter: on ? "drop-shadow(0 0 4px rgba(255,255,255,.8))" : "none" }}
          >
            <textPath href="#ring-a" textLength="1066" lengthAdjust="spacing">
              {RING_CODE.repeat(2)}
            </textPath>
          </text>
          {/* орбитальные фигуры */}
          <rect x="196" y="12" width="8" height="8" fill="none" stroke="#fff" />
          <circle cx="200" cy="388" r="4" fill="#fff" />
        </g>

        <g style={{ transformOrigin: "200px 200px", animation: "spin-rev 48s linear infinite" }}>
          <text
            className="ring-text"
            fontSize="12"
            fill={on ? "#cfe6ff" : "rgba(255,255,255,0.32)"}
            style={{ transition: "fill .6s" }}
          >
            <textPath href="#ring-b" textLength="826" lengthAdjust="spacing">
              {RING_SYMBOLS.repeat(2)}
            </textPath>
          </text>
          <path d="M332 200l-8 -14 16 0z" fill="none" stroke="#fff" />
          <circle cx="68" cy="200" r="3" fill="#fff" />
        </g>

        <g style={{ transformOrigin: "200px 200px", animation: "spin-slow 28s linear infinite" }}>
          <circle cx="200" cy="200" r="104" fill="none" stroke="rgba(255,255,255,0.18)" strokeDasharray="2 8" />
        </g>
      </svg>

      <span className="relative z-10 flex flex-col items-center text-center font-display font-bold uppercase leading-[0.95]">
        <span
          className="text-outline text-[13cqw] tracking-tight transition-all duration-700"
          style={on ? { color: "#fff", WebkitTextStroke: "1px #fff", textShadow: "0 0 30px rgba(255,255,255,.7)" } : undefined}
        >
          Think
        </span>
        <span className="my-1 font-mono text-[3.4cqw] font-medium tracking-[0.6em] text-ash-2">— in —</span>
        <span
          className="text-[15cqw] tracking-tight text-snow transition-all duration-700"
          style={{ textShadow: on ? "0 0 40px rgba(255,255,255,.9), 0 0 90px rgba(159,208,255,.5)" : "0 0 20px rgba(255,255,255,.35)" }}
        >
          Code
        </span>
      </span>
    </button>
  );
}
