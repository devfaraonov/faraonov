import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useMotionPrefs } from "@/context/MotionProvider";
import { useParallax } from "@/hooks/useParallax";

/** Слой глубины: объект смещается за курсором с заданной силой (чем больше — тем «ближе»). */
function Depth({ strength, className, children }: { strength: number; className: string; children: ReactNode }) {
  const { x, y } = useParallax(strength);
  return (
    <motion.div className={`absolute ${className}`} style={{ x, y }}>
      {children}
    </motion.div>
  );
}

function Cube({ size = 56 }: { size?: number }) {
  const half = size / 2;
  const faces = [
    `rotateY(0deg) translateZ(${half}px)`,
    `rotateY(90deg) translateZ(${half}px)`,
    `rotateY(180deg) translateZ(${half}px)`,
    `rotateY(-90deg) translateZ(${half}px)`,
    `rotateX(90deg) translateZ(${half}px)`,
    `rotateX(-90deg) translateZ(${half}px)`,
  ];
  return (
    <div style={{ perspective: 600, width: size, height: size }}>
      <div
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d", animation: "spin-xyz 22s linear infinite" }}
      >
        {faces.map((transform, i) => (
          <span
            key={i}
            className="absolute inset-0 border border-white/60 bg-white/[0.03]"
            style={{ transform }}
          />
        ))}
      </div>
    </div>
  );
}

/** Плавающие геометрические объекты hero-экрана. На слабых устройствах остаётся меньше объектов. */
export function FloatingShapes() {
  const { lite } = useMotionPrefs();
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <Depth strength={36} className="left-[5%] top-[9%] sm:left-[7%] sm:top-[24%]">
        <div style={{ animation: "float-y 7s ease-in-out infinite" }}>
          <Cube size={lite ? 38 : 56} />
        </div>
      </Depth>

      <Depth strength={-26} className="right-[5%] top-[8%] sm:right-[8%] sm:top-[20%]">
        <div style={{ animation: "float-y 9s ease-in-out infinite reverse" }}>
          <div
            className="h-20 w-20 rounded-full border border-dashed border-white/40 sm:h-28 sm:w-28"
            style={{ animation: "spin-slow 24s linear infinite" }}
          >
            <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_14px_#fff]" />
          </div>
        </div>
      </Depth>

      <Depth strength={46} className="bottom-[26%] right-[14%] hidden sm:block">
        <div style={{ animation: "float-y 8s ease-in-out infinite" }}>
          <svg width="46" height="42" viewBox="0 0 46 42" fill="none" style={{ animation: "spin-y 14s linear infinite" }}>
            <path d="M23 2 44 40H2Z" stroke="white" strokeOpacity="0.7" strokeWidth="1.2" strokeLinejoin="round" />
          </svg>
        </div>
      </Depth>

      <Depth strength={-40} className="bottom-[30%] left-[11%] hidden md:block">
        <div className="font-mono text-2xl text-white/35" style={{ animation: "float-y 10s ease-in-out infinite" }}>
          {"{ }"}
        </div>
      </Depth>

      <Depth strength={22} className="left-[22%] top-[14%] hidden md:block">
        <div className="font-mono text-lg text-white/30" style={{ animation: "float-y 6s ease-in-out infinite" }}>
          {"</>"}
        </div>
      </Depth>

      <Depth strength={-18} className="right-[26%] top-[62%] hidden lg:block">
        <div className="h-3 w-3 rotate-45 border border-white/50" style={{ animation: "spin-slow 16s linear infinite" }} />
      </Depth>

      <Depth strength={30} className="left-[40%] top-[8%] hidden lg:block">
        <div className="font-mono text-xs tracking-widest text-white/25">0x7FA · 1011</div>
      </Depth>

      {!lite && (
        <Depth strength={-52} className="right-[5%] bottom-[14%] hidden lg:block">
          <div style={{ animation: "float-y 11s ease-in-out infinite" }}>
            <Cube size={34} />
          </div>
        </Depth>
      )}
    </div>
  );
}
