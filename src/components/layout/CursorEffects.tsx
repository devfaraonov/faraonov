import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";
import { useMotionPrefs } from "@/context/MotionProvider";
import { pointer } from "@/lib/pointer";

const INTERACTIVE = "a, button, input, summary, [role='button'], [data-cursor]";

function CursorInner() {
  const visible = useMotionValue(0);
  const ringScale = useSpring(1, { stiffness: 260, damping: 20 });
  const ringX = useSpring(pointer.x, { stiffness: 380, damping: 32, mass: 0.5 });
  const ringY = useSpring(pointer.y, { stiffness: 380, damping: 32, mass: 0.5 });
  const glowX = useSpring(pointer.x, { stiffness: 90, damping: 24 });
  const glowY = useSpring(pointer.y, { stiffness: 90, damping: 24 });

  useEffect(() => {
    const onMove = () => visible.set(1);
    const onLeave = () => visible.set(0);
    const onOver = (e: PointerEvent) => {
      const target = e.target as Element | null;
      ringScale.set(target?.closest?.(INTERACTIVE) ? 1.9 : 1);
    };
    const onDown = () => ringScale.set(0.7);
    const onUp = () => ringScale.set(1);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [visible, ringScale]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[95] hidden md:block">
      {/* Мягкое световое пятно */}
      <motion.div className="absolute left-0 top-0" style={{ x: glowX, y: glowY, opacity: visible }}>
        <div
          className="h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(255,255,255,0.07), transparent 62%)" }}
        />
      </motion.div>
      {/* Кольцо */}
      <motion.div className="absolute left-0 top-0 mix-blend-difference" style={{ x: ringX, y: ringY, opacity: visible }}>
        <motion.div
          className="h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/70"
          style={{ scale: ringScale }}
        />
      </motion.div>
      {/* Точка */}
      <motion.div className="absolute left-0 top-0 mix-blend-difference" style={{ x: pointer.x, y: pointer.y, opacity: visible }}>
        <div className="h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
      </motion.div>
    </div>
  );
}

/**
 * Анимированный курсор — только для устройств с мышью.
 * Системный курсор не скрывается, поэтому стандартная работа мыши не страдает.
 */
export function CursorEffects() {
  const { finePointer, calm } = useMotionPrefs();
  if (!finePointer || calm) return null;
  return <CursorInner />;
}
