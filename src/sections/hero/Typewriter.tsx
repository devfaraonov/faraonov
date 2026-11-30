import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

interface TypewriterProps {
  text: string;
  /** typing runs while true; leaving the hero resets so it replays on return */
  active: boolean;
  reduce: boolean;
}

/** Terminal-style, character-by-character typing with a blinking caret. */
export function Typewriter({ text, active, reduce }: TypewriterProps) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    if (!active) return;
    if (reduce) {
      setCount(text.length);
      setDone(true);
      return;
    }
    let i = 0;
    let timer = 0;
    const first = !started.current;
    started.current = true;

    const tick = () => {
      i += 1;
      setCount(i);
      if (i >= text.length) {
        // a small breath after the last character
        timer = window.setTimeout(() => setDone(true), 500);
        return;
      }
      const ch = text[i - 1];
      const delay = ch === " " ? 95 : ch === "." || ch === "," ? 280 : 46 + Math.random() * 62;
      timer = window.setTimeout(tick, delay);
    };
    timer = window.setTimeout(tick, first ? 2100 : 500);

    return () => {
      window.clearTimeout(timer);
      setCount(0);
      setDone(false);
    };
  }, [active, text, reduce]);

  return (
    <div className="relative mx-auto w-full max-w-[34rem]">
      <p className="sr-only">{text}</p>
      <div
        aria-hidden
        className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-left font-mono text-[0.95rem] leading-relaxed backdrop-blur-md sm:text-lg"
      >
        <span className="select-none text-white/35">›</span>
        <div className="relative min-w-0 flex-1">
          {/* invisible full text reserves the final height → zero layout shift */}
          <span className="invisible block">{text}&nbsp;</span>
          <motion.span
            className="absolute inset-0 block"
            animate={{
              textShadow: done
                ? [
                    "0 0 0px rgba(255,255,255,0)",
                    "0 0 28px rgba(255,255,255,0.75)",
                    "0 0 16px rgba(255,255,255,0.28)",
                  ]
                : "0 0 0px rgba(255,255,255,0)",
            }}
            transition={{ duration: 1.8, ease: "easeOut" }}
          >
            {text.slice(0, count)}
            <span className="caret" />
          </motion.span>
        </div>
      </div>
      <motion.span
        aria-hidden
        className="absolute -bottom-px left-6 right-6 block h-px origin-center bg-gradient-to-r from-transparent via-white to-transparent"
        initial={false}
        animate={{ scaleX: done ? 1 : 0, opacity: done ? 0.8 : 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
