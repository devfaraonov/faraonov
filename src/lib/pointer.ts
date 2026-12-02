import { motionValue } from "framer-motion";

/**
 * Глобальное хранилище положения курсора/пальца.
 * Один-единственный слушатель на весь сайт — все эффекты читают отсюда.
 *  - x / y   — позиция в пикселях окна (для canvas и курсора)
 *  - nx / ny — нормализованная позиция −1…1 от центра окна (для параллакса)
 */
export const pointer = {
  x: motionValue(-9999),
  y: motionValue(-9999),
  nx: motionValue(0),
  ny: motionValue(0),
  /** Простые числа для canvas-циклов (без подписок) */
  raw: { x: -9999, y: -9999, active: false },
};

export function startPointerTracking(): () => void {
  const onMove = (e: PointerEvent) => {
    pointer.raw.x = e.clientX;
    pointer.raw.y = e.clientY;
    pointer.raw.active = true;
    pointer.x.set(e.clientX);
    pointer.y.set(e.clientY);
    pointer.nx.set((e.clientX / window.innerWidth) * 2 - 1);
    pointer.ny.set((e.clientY / window.innerHeight) * 2 - 1);
  };
  const onLeave = () => {
    pointer.raw.active = false;
    pointer.nx.set(0);
    pointer.ny.set(0);
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  return () => {
    window.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    onLeave();
  };
}
