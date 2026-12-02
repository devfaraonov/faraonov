import { useSpring, useTransform, type MotionValue } from "framer-motion";
import { pointer } from "@/lib/pointer";

/**
 * Плавное смещение объекта в зависимости от положения курсора (эффект глубины).
 * strength — максимальное смещение в пикселях.
 */
export function useParallax(strength: number): { x: MotionValue<number>; y: MotionValue<number> } {
  const rawX = useTransform(pointer.nx, (v) => v * strength);
  const rawY = useTransform(pointer.ny, (v) => v * strength);
  const x = useSpring(rawX, { stiffness: 70, damping: 20, mass: 0.8 });
  const y = useSpring(rawY, { stiffness: 70, damping: 20, mass: 0.8 });
  return { x, y };
}
