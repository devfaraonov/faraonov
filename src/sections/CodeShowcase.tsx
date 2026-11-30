import { useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MAX_LINES, SNIPPETS, type Snippet } from "@/data/snippets";
import type { TechId } from "@/data/technologies";
import { renderLine } from "@/utils/highlight";
import { SELECT_SNIPPET_EVENT } from "@/utils/events";
import { cn } from "@/utils/cn";

const AUTO_MS = 7000; // time each example stays on screen (6–8 s)
const HOLD_MS = 16000; // pause after a manual choice before auto-play resumes
const LINE_MS = 75;
const EASE = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* Code body — reveals line by line with a travelling caret            */
/* ------------------------------------------------------------------ */
function CodeBody({
  snippet,
  reduce,
  onLine,
}: {
  snippet: Snippet;
  reduce: boolean;
  onLine: (line: number) => void;
}) {
  const lines = snippet.code.split("\n");
  const [visible, setVisible] = useState(reduce ? lines.length : 0);

  useEffect(() => {
    if (reduce) {
      onLine(lines.length);
      return;
    }
    let n = 0;
    let interval = 0;
    const start = window.setTimeout(() => {
      interval = window.setInterval(() => {
        n += 1;
        setVisible(n);
        onLine(n);
        if (n >= lines.length) window.clearInterval(interval);
      }, LINE_MS);
    }, 140);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const typing = visible < lines.length;

  return (
    <pre
      className="m-0 overflow-x-auto py-4 font-mono text-[12.5px] sm:text-[13.5px]"
      style={{ minHeight: `calc(${MAX_LINES} * 1.7rem + 2rem)` }}
      aria-label={`${snippet.label} example, file ${snippet.file}`}
    >
      {lines.map((line, i) => {
        const shown = i < visible;
        const current = typing && i === visible - 1;
        return (
          <div
            key={i}
            className={cn(
              "flex h-[1.7rem] items-center whitespace-pre px-4 transition-colors duration-300 sm:px-5",
              shown ? "line-in" : "invisible",
              current && "bg-white/[0.045]",
            )}
          >
            <span
              className={cn(
                "w-7 shrink-0 select-none pr-4 text-right text-[11px] transition-colors",
                current ? "text-white" : "text-white/20",
              )}
            >
              {i + 1}
            </span>
            <code className="block">
              {renderLine(line, snippet.id)}
              {current && <span className="caret !h-[1em] !w-[0.5em]" />}
            </code>
          </div>
        );
      })}
    </pre>
  );
}

/* ------------------------------------------------------------------ */
/* Small icon buttons                                                  */
/* ------------------------------------------------------------------ */
function IconButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="flex h-7 w-7 items-center justify-center rounded-md border border-white/10 text-white/60 transition-all hover:border-white/35 hover:bg-white/[0.06] hover:text-white active:scale-90"
    >
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */
export function CodeShowcase() {
  const reduce = !!useReducedMotion();
  const windowRef = useRef<HTMLDivElement>(null);
  const inView = useInView(windowRef, { amount: 0.3 });

  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hold, setHold] = useState(false);
  const [line, setLine] = useState(0);

  const progress = useMotionValue(0);
  const elapsed = useRef(0);
  const live = useRef({ inView, hover, paused, hold });
  live.current = { inView, hover, paused, hold };

  const snippet = SNIPPETS[index];
  const next = SNIPPETS[(index + 1) % SNIPPETS.length];

  const select = useCallback(
    (i: number) => {
      setIndex((cur) => {
        if (cur !== i) setLine(0);
        return i;
      });
      setHold(true);
      setPaused(false);
      elapsed.current = 0;
      progress.set(1);
    },
    [progress],
  );

  const step = (dir: 1 | -1) => select((index + dir + SNIPPETS.length) % SNIPPETS.length);

  // external requests ("See it in the editor")
  useEffect(() => {
    const handler = (e: Event) => {
      const id = (e as CustomEvent<TechId>).detail;
      const i = SNIPPETS.findIndex((s) => s.id === id);
      if (i >= 0) select(i);
    };
    window.addEventListener(SELECT_SNIPPET_EVENT, handler);
    return () => window.removeEventListener(SELECT_SNIPPET_EVENT, handler);
  }, [select]);

  // single rAF clock: drives both the progress bar and the auto-advance
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(now - last, 100);
      last = now;
      const s = live.current;
      if (s.inView && !s.hover && !s.paused) {
        elapsed.current += dt;
        if (s.hold) {
          if (elapsed.current >= HOLD_MS) {
            elapsed.current = 0;
            setHold(false);
          } else {
            progress.set(1 - elapsed.current / HOLD_MS);
          }
        } else if (elapsed.current >= AUTO_MS) {
          elapsed.current = 0;
          setLine(0);
          setIndex((i) => (i + 1) % SNIPPETS.length);
          progress.set(0);
        } else {
          progress.set(elapsed.current / AUTO_MS);
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [progress]);

  const onEnter = (e: PointerEvent) => e.pointerType === "mouse" && setHover(true);
  const onLeave = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    setHover(false);
    // always leave a comfortable reading window after the pointer goes away
    if (!live.current.hold) elapsed.current = Math.min(elapsed.current, AUTO_MS - 3000);
  };

  const status = paused
    ? "Auto-play paused"
    : hover
      ? "Paused while you read"
      : hold
        ? "Your pick — auto-play resumes shortly"
        : `Next → ${next.label}`;

  return (
    <section id="code" aria-labelledby="code-title" className="relative px-5 py-28 sm:px-8 sm:py-40">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          index="03"
          eyebrow="Code"
          title="A Glimpse Into Code."
          subtitle="A little bit of logic, a lot of curiosity."
          id="code-title"
          className="mb-12 lg:mb-16"
        />

        <motion.div
          ref={windowRef}
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 1.1, ease: EASE }}
          className="relative"
        >
          <div aria-hidden className="pointer-events-none absolute -inset-10 -z-10 rounded-[3rem] bg-white/[0.035] blur-3xl" />

          <div
            onPointerEnter={onEnter}
            onPointerLeave={onLeave}
            className="glass overflow-hidden rounded-2xl bg-[#080808]/90"
            style={{ backgroundColor: "rgba(8,8,8,0.88)" }}
          >
            {/* title bar */}
            <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 border-b border-white/10 px-4 py-3">
              <div className="flex gap-1.5" aria-hidden>
                <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
              </div>
              <div className="flex items-center justify-center overflow-hidden font-mono text-[11px] text-mute sm:text-xs">
                <span className="hidden text-white/30 sm:inline">faraonov / sandbox /&nbsp;</span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={snippet.file}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="text-white"
                  >
                    {snippet.file}
                  </motion.span>
                </AnimatePresence>
              </div>
              <div className="flex items-center gap-1.5">
                <IconButton label="Previous example" onClick={() => step(-1)}>
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                    <path d="M15 6l-6 6 6 6" />
                  </svg>
                </IconButton>
                <IconButton
                  label={paused ? "Resume auto-play" : "Pause auto-play"}
                  onClick={() => {
                    setPaused((p) => !p);
                    setHold(false);
                  }}
                >
                  {paused ? (
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
                      <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
                    </svg>
                  )}
                </IconButton>
                <IconButton label="Next example" onClick={() => step(1)}>
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </IconButton>
              </div>
            </div>

            {/* language tabs */}
            <div role="tablist" aria-label="Language examples" className="no-scrollbar flex overflow-x-auto border-b border-white/10 bg-white/[0.015]">
              {SNIPPETS.map((s, i) => {
                const active = i === index;
                return (
                  <button
                    key={s.id}
                    role="tab"
                    type="button"
                    id={`tab-${s.id}`}
                    aria-selected={active}
                    aria-controls="code-panel"
                    tabIndex={active ? 0 : -1}
                    onClick={() => select(i)}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowRight") step(1);
                      if (e.key === "ArrowLeft") step(-1);
                    }}
                    className={cn(
                      "relative shrink-0 whitespace-nowrap px-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors sm:px-5",
                      active ? "text-white" : "text-mute hover:text-white/90",
                    )}
                  >
                    {s.label}
                    {active && (
                      <motion.span
                        layoutId="code-tab-underline"
                        className="absolute inset-x-3 bottom-0 h-px bg-white shadow-[0_0_10px_#fff]"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* code */}
            <div id="code-panel" role="tabpanel" aria-labelledby={`tab-${snippet.id}`} className="relative">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={snippet.id}
                  initial={{ opacity: 0, filter: "blur(6px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, filter: "blur(6px)", y: -6 }}
                  transition={{ duration: 0.3 }}
                >
                  <CodeBody snippet={snippet} reduce={reduce} onLine={setLine} />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* status bar + progress */}
            <div className="relative border-t border-white/10 bg-white/[0.02] px-4 py-2.5 font-mono text-[10.5px] text-mute sm:text-[11px]">
              <div className="absolute inset-x-0 top-0 h-px bg-white/5">
                <motion.div
                  style={{ scaleX: progress }}
                  className={cn(
                    "h-full origin-left transition-colors duration-500",
                    hold ? "bg-white/40" : "bg-white shadow-[0_0_10px_rgba(255,255,255,0.9)]",
                  )}
                />
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="tabular-nums">
                  Ln {Math.max(line, 1)}, Col 1
                </span>
                <span className="hidden truncate sm:block" aria-live="polite">
                  {status}
                </span>
                <span className="flex items-center gap-3">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={snippet.label}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="text-white"
                    >
                      {snippet.label}
                    </motion.span>
                  </AnimatePresence>
                  <span className="text-white/30">UTF-8</span>
                </span>
              </div>
              <p className="mt-1.5 truncate text-center sm:hidden">{status}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
