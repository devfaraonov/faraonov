import { useEffect, useRef, useState, type RefObject } from "react";

/**
 * Возвращает [ref, видим ли элемент сейчас].
 * Используется, чтобы ставить на паузу canvas-циклы и анимации вне экрана.
 */
export function useInView<T extends Element>(
  rootMargin = "100px"
): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return [ref, inView];
}
