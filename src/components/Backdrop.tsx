import { motion, useReducedMotion, useTransform } from "motion/react";
import { usePointerParallax } from "@/hooks/usePointer";

/** Fixed, layered atmosphere: graphite gradient, fine grid, soft white glows. */
export function Backdrop() {
  const reduce = useReducedMotion();
  const { x, y } = usePointerParallax(30, 22);
  const gx = useTransform(x, (v) => (reduce ? 0 : v * 70));
  const gy = useTransform(y, (v) => (reduce ? 0 : v * 70));
  const hx = useTransform(x, (v) => (reduce ? 0 : v * -40));
  const hy = useTransform(y, (v) => (reduce ? 0 : v * -40));

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,#161616_0%,#080808_45%,#050505_100%)]" />
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 35%, #000 20%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 35%, #000 20%, transparent 75%)",
        }}
      />
      <motion.div
        style={{ x: gx, y: gy }}
        className="absolute left-1/2 top-[18%] h-[46rem] w-[46rem] -translate-x-1/2 rounded-full bg-white/[0.045] blur-[120px]"
      />
      <motion.div
        style={{ x: hx, y: hy }}
        className="absolute -bottom-40 right-[-10%] h-[34rem] w-[34rem] rounded-full bg-white/[0.03] blur-[120px]"
      />
    </div>
  );
}
