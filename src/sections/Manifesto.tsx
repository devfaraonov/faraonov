import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { PHRASE } from "@/config/profile";

function Word({
  text,
  i,
  n,
  progress,
  reduce,
}: {
  text: string;
  i: number;
  n: number;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const start = (i / n) * 0.72;
  const end = start + 0.16;
  const opacity = useTransform(progress, [start, end], [0.08, 1]);
  const blur = useTransform(progress, [start, end], ["blur(14px)", "blur(0px)"]);
  const y = useTransform(progress, [start, end], [22, 0]);

  return (
    <motion.span
      style={reduce ? undefined : { opacity, filter: blur, y }}
      className="mr-[0.28em] inline-block last:mr-0"
    >
      {text}
    </motion.span>
  );
}

/**
 * The emotional centre of the site: the phrase assembles word by word as you scroll,
 * then settles with a glowing caret.
 */
export function Manifesto() {
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  const words = PHRASE.split(" ");
  const ringScale = useTransform(smooth, [0, 1], [0.6, 1.25]);
  const ringOpacity = useTransform(smooth, [0, 0.5, 1], [0, 0.9, 0.5]);
  const glow = useTransform(smooth, [0.5, 1], [0, 1]);
  const caretOpacity = useTransform(smooth, [0.82, 0.92], [0, 1]);

  return (
    <section
      ref={ref}
      aria-label="The idea behind it all"
      className={reduce ? "relative px-5 py-32" : "relative h-[240vh]"}
    >
      <div className={reduce ? "relative" : "sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden px-5 sm:px-8"}>
        {/* concentric rings that bloom with the scroll */}
        <motion.div
          aria-hidden
          style={reduce ? undefined : { scale: ringScale, opacity: ringOpacity }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[min(140vw,64rem)] w-[min(140vw,64rem)] -translate-x-1/2 -translate-y-1/2"
        >
          <svg viewBox="0 0 800 800" className="h-full w-full">
            <circle cx="400" cy="400" r="395" fill="none" stroke="rgba(255,255,255,0.07)" />
            <circle cx="400" cy="400" r="300" fill="none" stroke="rgba(255,255,255,0.06)" strokeDasharray="2 10" />
            <circle cx="400" cy="400" r="200" fill="none" stroke="rgba(255,255,255,0.05)" />
          </svg>
        </motion.div>
        <motion.div
          aria-hidden
          style={reduce ? undefined : { opacity: glow }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[min(90vw,60rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.07] blur-[110px]"
        />

        <div className="relative z-10 mx-auto max-w-6xl text-center">
          <p className="mb-8 font-mono text-[10px] uppercase tracking-[0.4em] text-mute sm:mb-10 sm:text-xs">
            — the thought behind it all —
          </p>
          <p className="sr-only">{PHRASE}</p>
          <p
            aria-hidden
            className="font-display text-[clamp(2.2rem,8.4vw,6.8rem)] font-bold leading-[1.06] tracking-[-0.035em]"
          >
            {words.map((w, i) => (
              <Word key={i} text={w} i={i} n={words.length} progress={smooth} reduce={reduce} />
            ))}
            <motion.span
              style={reduce ? undefined : { opacity: caretOpacity }}
              className="caret ml-1 !h-[0.8em] !w-[0.12em] align-baseline"
            />
          </p>
        </div>
      </div>
    </section>
  );
}
