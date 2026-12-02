import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { useMotionPrefs } from "@/context/MotionProvider";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Максимальный угол наклона в градусах */
  max?: number;
  /** Световой блик, следующий за курсором */
  glare?: boolean;
}

/**
 * Карточка с 3D-наклоном за курсором и бликом.
 * Работает только с мышью — на сенсорных экранах остаётся обычной карточкой,
 * чтобы не мешать прокрутке.
 */
export function TiltCard({ children, className, style, max = 9, glare = true }: TiltCardProps) {
  const { calm } = useMotionPrefs();
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 160, damping: 18 });
  const sry = useSpring(ry, { stiffness: 160, damping: 18 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || calm || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * max * 2);
    rx.set(-(py - 0.5) * max * 2);
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
  };

  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`group/tilt relative ${className ?? ""}`}
      style={{ ...style, rotateX: srx, rotateY: sry, transformPerspective: 1000 }}
    >
      {children}
      {glare && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.10), transparent 45%)",
          }}
        />
      )}
    </motion.div>
  );
}
