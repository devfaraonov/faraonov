import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";

/** Тонкая линия прогресса сверху и процент прокрутки в углу (обновляется без перерисовок React). */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const labelRef = useRef<HTMLSpanElement>(null);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (labelRef.current) {
      labelRef.current.textContent = `${String(Math.round(v * 100)).padStart(2, "0")}%`;
    }
  });

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-white shadow-[0_0_14px_rgba(255,255,255,0.9)]"
        style={{ scaleX }}
      />
      <span
        ref={labelRef}
        aria-hidden="true"
        className="pointer-events-none fixed bottom-5 left-5 z-[60] hidden font-mono text-[11px] tracking-[0.3em] text-ash lg:block"
      >
        00%
      </span>
    </>
  );
}
