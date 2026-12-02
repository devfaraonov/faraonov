import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig } from "framer-motion";

const STORAGE_KEY = "faraonov:calm";

interface MotionState {
  /** true — упрощённый режим: без тяжёлых эффектов и автодвижения */
  calm: boolean;
  /** true — слабое/сенсорное устройство: меньше частиц и эффектов */
  lite: boolean;
  /** true — есть мышь с наведением (можно показывать кастомный курсор) */
  finePointer: boolean;
  toggleCalm: () => void;
}

const MotionCtx = createContext<MotionState | null>(null);

function useMediaQueryValue(query: string, fallback = false): boolean {
  const [matches, setMatches] = useState(() =>
    typeof window === "undefined" ? fallback : window.matchMedia(query).matches
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const handler = () => setMatches(mq.matches);
    handler();
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [query]);
  return matches;
}

function detectLite(): boolean {
  if (typeof window === "undefined") return false;
  const nav = navigator as Navigator & { deviceMemory?: number };
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const smallScreen = window.matchMedia("(max-width: 640px)").matches;
  const fewCores = (nav.hardwareConcurrency ?? 8) <= 4;
  const lowMemory = (nav.deviceMemory ?? 8) <= 4;
  return coarse || smallScreen || fewCores || lowMemory;
}

function readStoredCalm(): boolean | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === "1") return true;
    if (v === "0") return false;
  } catch {
    /* ignore */
  }
  return null;
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const systemReduced = useMediaQueryValue("(prefers-reduced-motion: reduce)");
  const finePointer = useMediaQueryValue("(hover: hover) and (pointer: fine)");
  const [stored, setStored] = useState<boolean | null>(readStoredCalm);
  const [lite] = useState(detectLite);

  // Явный выбор посетителя важнее системной настройки; без выбора — следуем системе.
  const calm = stored ?? systemReduced;

  const toggleCalm = useCallback(() => {
    const next = !calm;
    setStored(next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
    } catch {
      /* ignore */
    }
  }, [calm]);

  useLayoutEffect(() => {
    document.documentElement.dataset.calm = calm ? "true" : "false";
  }, [calm]);

  const value = useMemo(
    () => ({ calm, lite, finePointer, toggleCalm }),
    [calm, lite, finePointer, toggleCalm]
  );

  return (
    <MotionCtx.Provider value={value}>
      <MotionConfig reducedMotion={calm ? "always" : "never"}>{children}</MotionConfig>
    </MotionCtx.Provider>
  );
}

export function useMotionPrefs(): MotionState {
  const ctx = useContext(MotionCtx);
  if (!ctx) throw new Error("useMotionPrefs must be used inside MotionProvider");
  return ctx;
}
