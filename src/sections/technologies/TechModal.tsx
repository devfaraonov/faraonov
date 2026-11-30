import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { TECHS, TECH_BY_ID, type TechId } from "@/data/technologies";
import { SNIPPET_BY_ID } from "@/data/snippets";
import { renderLine } from "@/utils/highlight";
import { showInEditor } from "@/utils/events";

interface Props {
  techId: TechId;
  onClose: () => void;
  onNavigate: (id: TechId) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function TechModal({ techId, onClose, onNavigate }: Props) {
  const tech = TECH_BY_ID[techId];
  const snippet = SNIPPET_BY_ID[techId];
  const index = TECHS.findIndex((t) => t.id === techId);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const step = (dir: 1 | -1) => onNavigate(TECHS[(index + dir + TECHS.length) % TECHS.length].id);

  // scroll lock, focus handling, keyboard
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>("button, a[href]");
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const previewLines = snippet.code.split("\n").slice(0, 9);

  return (
    <motion.div
      className="fixed inset-0 z-[85] flex items-center justify-center p-3 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <button
        type="button"
        aria-label="Close panel"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/75 backdrop-blur-md"
      />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tech-modal-title"
        initial={{ opacity: 0, y: 40, scale: 0.94, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: 24, scale: 0.97, filter: "blur(6px)" }}
        transition={{ duration: 0.55, ease: EASE }}
        className="glass relative max-h-[92svh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-[#0a0a0a]/90 p-6 shadow-[0_0_120px_-30px_rgba(255,255,255,0.25)] sm:p-10"
        style={{ backgroundColor: "rgba(8,8,8,0.92)" }}
      >
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/[0.06] blur-3xl" aria-hidden />

        <div className="relative flex items-start justify-between gap-4">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-mute">
            {String(index + 1).padStart(2, "0")} / {String(TECHS.length).padStart(2, "0")}
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-all hover:rotate-90 hover:border-white/50 hover:text-white active:scale-90"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <motion.div
          key={techId}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="relative"
        >
          <h3
            id="tech-modal-title"
            className="mt-4 font-display text-6xl font-extrabold leading-none tracking-[-0.04em] sm:text-8xl"
          >
            {tech.name}
          </h3>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
            <span>{tech.kind}</span>
            <span className="h-3 w-px bg-white/20" aria-hidden />
            <span>{tech.origin}</span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-white/80">
              <span className="relative flex h-1.5 w-1.5">
                <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-white" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-white" />
              </span>
              Currently exploring
            </span>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-[1.05fr_1fr]">
            <div className="space-y-6">
              <p className="text-base leading-relaxed text-white/85 sm:text-lg">{tech.about}</p>
              <div>
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.28em] text-mute">Why it interests me</p>
                <p className="text-sm leading-relaxed text-mute sm:text-base">{tech.interest}</p>
              </div>
              <ul className="flex flex-wrap gap-2" aria-label="Topics">
                {tech.tags.map((t) => (
                  <li key={t} className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-white/75">
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/60">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 font-mono text-[11px] text-mute">
                <span>{snippet.file}</span>
                <span className="uppercase tracking-[0.2em]">{snippet.label}</span>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-6" aria-label={`${tech.name} code sample`}>
                {previewLines.map((l, i) => (
                  <div key={i} className="flex gap-4 whitespace-pre">
                    <span className="w-4 select-none text-right text-white/20">{i + 1}</span>
                    <code>{renderLine(l, techId)}</code>
                  </div>
                ))}
                {snippet.code.split("\n").length > previewLines.length && (
                  <div className="flex gap-4 text-white/25">
                    <span className="w-4 text-right">…</span>
                  </div>
                )}
              </pre>
            </div>
          </div>
        </motion.div>

        <div className="relative mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous technology"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-all hover:-translate-x-0.5 hover:border-white/50 active:scale-90"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <path d="M15 6l-6 6 6 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next technology"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-all hover:translate-x-0.5 hover:border-white/50 active:scale-90"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              window.setTimeout(() => showInEditor(techId), 250);
            }}
            className="group inline-flex items-center gap-3 rounded-full bg-white px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-black transition-all hover:shadow-[0_0_40px_rgba(255,255,255,0.45)] active:scale-95"
          >
            See it in the editor
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
