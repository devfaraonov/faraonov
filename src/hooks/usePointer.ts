import { motionValue, useSpring } from "motion/react";

/**
 * Shared, normalised pointer position (-1 … 1) for the whole page.
 * One global listener feeds every parallax consumer.
 */
const px = motionValue(0);
const py = motionValue(0);
let bound = false;

function bind() {
  if (bound || typeof window === "undefined") return;
  bound = true;
  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch") return;
      px.set((e.clientX / window.innerWidth) * 2 - 1);
      py.set((e.clientY / window.innerHeight) * 2 - 1);
    },
    { passive: true },
  );
}

/** Smoothed pointer values; each consumer gets its own spring. */
export function usePointerParallax(stiffness = 55, damping = 18) {
  bind();
  const x = useSpring(px, { stiffness, damping, mass: 0.7 });
  const y = useSpring(py, { stiffness, damping, mass: 0.7 });
  return { x, y };
}
