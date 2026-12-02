import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

interface ToastItem {
  id: number;
  message: string;
  kind: "success" | "error";
}

interface ToastApi {
  notify: (message: string, kind?: ToastItem["kind"]) => void;
}

const ToastCtx = createContext<ToastApi | null>(null);

/** Одно уведомление за раз; один таймер, который очищается при размонтировании. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const [toast, setToast] = useState<ToastItem | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const counter = useRef(0);

  const dismiss = useCallback(() => {
    window.clearTimeout(timer.current);
    setToast(null);
  }, []);

  const notify = useCallback((message: string, kind: ToastItem["kind"] = "success") => {
    window.clearTimeout(timer.current);
    counter.current += 1;
    setToast({ id: counter.current, message, kind });
    timer.current = window.setTimeout(() => setToast(null), 2800);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const api = useMemo(() => ({ notify }), [notify]);

  return (
    <ToastCtx.Provider value={api}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-[90] flex justify-center px-4"
      >
        <AnimatePresence mode="wait">
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto flex max-w-full items-center gap-3 rounded-full border border-white/20 bg-ink-2/95 py-2 pl-3 pr-2 text-sm text-snow shadow-[0_0_40px_rgba(255,255,255,0.12)] backdrop-blur-md"
            >
              <span
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${
                  toast.kind === "success" ? "bg-snow text-ink" : "bg-ash text-ink"
                }`}
              >
                {toast.kind === "success" ? <Check size={14} strokeWidth={3} /> : <X size={14} strokeWidth={3} />}
              </span>
              <span className="min-w-0 break-words">{toast.message}</span>
              <button
                type="button"
                onClick={dismiss}
                aria-label={t.contacts.dismiss}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-ash-2 transition hover:bg-white/10 hover:text-snow"
              >
                <X size={14} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ToastCtx.Provider>
  );
}

export function useToast(): ToastApi {
  const ctx = useContext(ToastCtx);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}
