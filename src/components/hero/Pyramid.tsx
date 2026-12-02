import { motion, useSpring, useTransform } from "framer-motion";
import type { CSSProperties } from "react";
import { pointer } from "@/lib/pointer";

const BASE = 260; // ширина основания, px
const HEIGHT = 300; // высота пирамиды, px
const SLANT = Math.sqrt(HEIGHT * HEIGHT + (BASE / 2) ** 2); // высота грани
const TILT = (Math.atan2(BASE / 2, HEIGHT) * 180) / Math.PI; // наклон грани к вертикали

/**
 * Каркасная 3D-пирамида — фирменный знак сайта (отсылка к нику).
 * Собрана из 4 CSS-граней с SVG-контуром; вращается медленно и
 * наклоняется вслед за курсором. Никакого WebGL — очень лёгкая.
 */
export function Pyramid() {
  const rotX = useSpring(useTransform(pointer.ny, (v) => -14 + v * -10), { stiffness: 60, damping: 18 });
  const rotY = useSpring(useTransform(pointer.nx, (v) => v * 22), { stiffness: 60, damping: 18 });

  const faceStyle = (i: number): CSSProperties =>
    ({
      "--pw": `${BASE}px`,
      "--ph": `${SLANT}px`,
      "--tilt": `${TILT}deg`,
      "--ry": `${i * 90}deg`,
    }) as CSSProperties;

  return (
    <div aria-hidden="true" className="relative h-0 w-0" style={{ perspective: 1400 }}>
      <motion.div
        className="absolute left-0 top-0"
        style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
      >
        <div
          className="pyramid"
          style={{
            transformStyle: "preserve-3d",
            animation: "spin-y 36s linear infinite",
            transform: `translateY(${HEIGHT / 2}px)`,
          }}
        >
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="pyramid-face" style={faceStyle(i)}>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" width="100%" height="100%">
                <defs>
                  <linearGradient id={`pf-${i}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#fff" stopOpacity="0.16" />
                    <stop offset="1" stopColor="#fff" stopOpacity="0.01" />
                  </linearGradient>
                </defs>
                <polygon
                  points="50,0.5 0.5,99.5 99.5,99.5"
                  fill={`url(#pf-${i})`}
                  stroke="rgba(255,255,255,0.75)"
                  strokeWidth="1.2"
                  vectorEffect="non-scaling-stroke"
                  strokeLinejoin="round"
                />
                {/* Внутренние линии-«кладка» */}
                <line x1="25" y1="50" x2="75" y2="50" stroke="rgba(255,255,255,0.18)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                <line x1="37.500" y1="25" x2="62.500" y2="25" stroke="rgba(255,255,255,0.18)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                <line x1="12.500" y1="75" x2="87.500" y2="75" stroke="rgba(255,255,255,0.18)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
          ))}
          {/* Основание */}
          <div
            className="absolute left-1/2 border border-white/30 bg-white/[0.03]"
            style={{
              width: BASE,
              height: BASE,
              marginLeft: -BASE / 2,
              top: -BASE / 2,
              transform: "rotateX(90deg)",
            }}
          />
          {/* Светящаяся вершина */}
          <div
            className="absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-white"
            style={{ top: -HEIGHT - 5, boxShadow: "0 0 30px 10px rgba(255,255,255,0.7), 0 0 90px 30px rgba(159,208,255,0.35)" }}
          />
        </div>
      </motion.div>
    </div>
  );
}
