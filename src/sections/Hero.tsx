import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { PHRASE } from "@/config/profile";
import { TECH_BY_ID } from "@/data/technologies";
import { usePointerParallax } from "@/hooks/usePointer";
import { scrollToId } from "@/hooks/useActiveSection";
import { openTech } from "@/utils/events";
import { Typewriter } from "./hero/Typewriter";
import { FloatingTechCard, type HeroCardConfig } from "./hero/FloatingTechCard";

const HERO_CARDS: HeroCardConfig[] = [
  { id: "cpp", side: "l", x: "4%", y: "19%", dx: 16, dy: 22, rot: 5, dur: 17, delay: 0, depth: 30, size: "lg" },
  { id: "python", side: "r", x: "6%", y: "16%", dx: -14, dy: 18, rot: 4, dur: 19, delay: 5, depth: 22, size: "md" },
  { id: "lua", side: "l", x: "12%", y: "27%", dx: 12, dy: 16, rot: 6, dur: 14, delay: 9, depth: 44, size: "sm" },
  { id: "javascript", side: "l", x: "8%", y: "50%", dx: 18, dy: -20, rot: 4, dur: 21, delay: 3, depth: 24, size: "md" },
  { id: "typescript", side: "r", x: "9%", y: "39%", dx: -16, dy: 20, rot: 5, dur: 18, delay: 11, depth: 36, size: "lg" },
  { id: "luau", side: "l", x: "3%", y: "73%", dx: 14, dy: 14, rot: 7, dur: 15, delay: 7, depth: 50, size: "sm" },
  { id: "csharp", side: "r", x: "3%", y: "64%", dx: -12, dy: 18, rot: 6, dur: 16, delay: 2, depth: 40, size: "sm" },
  { id: "java", side: "l", x: "15%", y: "85%", dx: 16, dy: 12, rot: 4, dur: 20, delay: 13, depth: 20, size: "md" },
  { id: "html", side: "r", x: "13%", y: "82%", dx: -18, dy: 14, rot: 5, dur: 18, delay: 6, depth: 28, size: "sm" },
];

const MOBILE_ORDER = ["cpp", "python", "javascript", "typescript", "csharp", "lua", "luau", "java", "html"] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = !!useReducedMotion();
  const inView = useInView(ref, { amount: 0.4 });
  const { x: px, y: py } = usePointerParallax();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const lift = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);

  // pointer-driven layers
  const ghostX = useTransform(px, (v) => (reduce ? 0 : v * -22));
  const ghostY = useTransform(py, (v) => (reduce ? 0 : v * -14));
  const titleX = useTransform(px, (v) => (reduce ? 0 : v * 8));
  const titleY = useTransform(py, (v) => (reduce ? 0 : v * 5));
  const ringX = useTransform(px, (v) => (reduce ? 0 : v * 18));
  const ringY = useTransform(py, (v) => (reduce ? 0 : v * 18));
  const crossX = useTransform(px, (v) => `${((v + 1) / 2) * 100}vw`);
  const crossY = useTransform(py, (v) => `${((v + 1) / 2) * 100}vh`);
  const readX = useTransform(px, (v) =>
    String(Math.round(((v + 1) / 2) * (typeof window === "undefined" ? 0 : window.innerWidth))).padStart(4, "0"),
  );
  const readY = useTransform(py, (v) =>
    String(Math.round(((v + 1) / 2) * (typeof window === "undefined" ? 0 : window.innerHeight))).padStart(4, "0"),
  );

  // let the page know it should wait before the first-ever typing run
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const letters = "faraonov".split("");

  return (
    <section
      id="top"
      ref={ref}
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pb-24 pt-28 sm:px-8"
    >
      {/* geometric depth layers */}
      <motion.div
        aria-hidden
        style={{ x: ringX, y: ringY }}
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[min(120vw,56rem)] w-[min(120vw,56rem)] -translate-x-1/2 -translate-y-1/2"
      >
        <svg viewBox="0 0 800 800" className="h-full w-full">
          <circle cx="400" cy="400" r="390" fill="none" stroke="rgba(255,255,255,0.06)" />
          <circle cx="400" cy="400" r="290" fill="none" stroke="rgba(255,255,255,0.05)" strokeDasharray="2 10" />
          <g className="spin-slow origin-center" style={{ "--dur": "120s", transformBox: "fill-box" } as CSSProperties}>
            <circle cx="400" cy="400" r="340" fill="none" stroke="rgba(255,255,255,0.08)" strokeDasharray="1 7" />
            <circle cx="400" cy="60" r="3" fill="#fff" opacity="0.7" />
          </g>
          <circle cx="400" cy="400" r="190" fill="none" stroke="rgba(255,255,255,0.04)" />
        </svg>
      </motion.div>

      {/* crosshair that follows the cursor (fine pointers only) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden overflow-hidden [@media(pointer:fine)]:block">
        <motion.span style={{ x: crossX }} className="absolute inset-y-0 left-0 block w-px bg-gradient-to-b from-transparent via-white/[0.07] to-transparent" />
        <motion.span style={{ y: crossY }} className="absolute inset-x-0 top-0 block h-px bg-gradient-to-r from-transparent via-white/[0.07] to-transparent" />
      </div>

      {/* corner marks */}
      <div aria-hidden className="pointer-events-none absolute inset-x-5 bottom-8 top-24 hidden sm:block sm:inset-x-8">
        <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-white/20" />
        <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-white/20" />
        <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-white/20" />
        <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-white/20" />
        <span className="absolute bottom-3 left-6 hidden font-mono text-[10px] tracking-[0.2em] text-white/30 [@media(pointer:fine)]:block">
          X:<motion.span>{readX}</motion.span> · Y:<motion.span>{readY}</motion.span>
        </span>
      </div>

      {/* floating tech cards — desktop */}
      {HERO_CARDS.map((cfg, i) => (
        <FloatingTechCard
          key={cfg.id}
          tech={TECH_BY_ID[cfg.id]}
          cfg={cfg}
          index={i}
          px={px}
          py={py}
          reduce={reduce}
          onOpen={openTech}
        />
      ))}

      {/* main content */}
      <motion.div
        style={{ opacity: fade, y: lift }}
        className="relative z-20 flex w-full max-w-5xl flex-col items-center text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 14, letterSpacing: "0.1em" }}
          animate={{ opacity: 1, y: 0, letterSpacing: "0.38em" }}
          transition={{ duration: 1.4, delay: 0.2, ease: EASE }}
          className="mb-5 font-mono text-[10px] uppercase text-mute sm:mb-7 sm:text-xs"
        >
          Hello, world. I'm
        </motion.p>

        <h1 className="relative">
          <span className="sr-only">faraonov</span>
          {/* outlined ghost for depth */}
          <motion.span
            aria-hidden
            style={{ x: ghostX, y: ghostY }}
            className="text-outline pointer-events-none absolute inset-0 translate-x-[0.04em] translate-y-[0.05em] select-none font-display text-[clamp(3.4rem,15vw,9rem)] font-extrabold leading-[0.95] tracking-[-0.05em]"
          >
            faraonov
          </motion.span>
          <motion.span
            aria-hidden
            style={{ x: titleX, y: titleY }}
            className="relative flex font-display text-[clamp(3.4rem,15vw,9rem)] font-extrabold leading-[0.95] tracking-[-0.05em] [filter:drop-shadow(0_0_38px_rgba(255,255,255,0.22))]"
          >
            {letters.map((ch, i) => (
              <span key={i} className="inline-block overflow-hidden px-[0.01em] pb-[0.12em] pt-[0.06em]">
                <motion.span
                  className="inline-block"
                  initial={{ y: "115%", opacity: 0, filter: "blur(12px)" }}
                  animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: 1.2, delay: 0.35 + i * 0.07, ease: EASE }}
                  whileHover={reduce ? undefined : { y: "-6%", transition: { duration: 0.25 } }}
                >
                  {ch}
                </motion.span>
              </span>
            ))}
          </motion.span>
        </h1>

        <div className="mt-2 overflow-hidden sm:mt-3">
          <motion.p
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1, delay: 1.0, ease: EASE }}
            className="font-display text-lg font-semibold tracking-[0.02em] text-white sm:text-2xl"
          >
            Aspiring Software Engineer
          </motion.p>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.1, delay: 1.25, ease: EASE }}
          className="mt-5 max-w-xl text-[15px] leading-relaxed text-mute sm:mt-6 sm:text-base"
        >
          A curious mind exploring the world of software engineering, programming and technology.
          Learning, experimenting and building towards something greater.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.45, ease: EASE }}
          className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/80"
        >
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
            <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
            <circle cx="12" cy="9.5" r="2.5" />
          </svg>
          Based in Belarus
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.7, ease: EASE }}
          className="mt-9 w-full sm:mt-11"
        >
          <Typewriter text={PHRASE} active={mounted && inView} reduce={reduce} />
        </motion.div>

        {/* tablet / mobile chips: in flow, never overlap text */}
        <ul className="mt-9 flex max-w-md flex-wrap justify-center gap-2.5 xl:hidden" aria-label="Technologies">
          {MOBILE_ORDER.map((id, i) => {
            const t = TECH_BY_ID[id];
            return (
              <li
                key={id}
                className={`drift ${i >= 6 ? "hidden sm:block" : ""}`}
                style={
                  {
                    "--dx": `${3 + (i % 3) * 2}px`,
                    "--dy": `${4 + (i % 4) * 2}px`,
                    "--rot": `${1.5 + (i % 3)}deg`,
                    "--dur": `${9 + i * 1.3}s`,
                    "--delay": `-${i * 1.7}s`,
                  } as CSSProperties
                }
              >
                <motion.button
                  type="button"
                  onClick={() => openTech(id)}
                  aria-label={`${t.name} — open details`}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.9 + i * 0.07, duration: 0.7, ease: EASE }}
                  whileTap={{ scale: 0.92 }}
                  className="glass rounded-xl px-3.5 py-2 font-mono text-xs text-white/85"
                >
                  {t.name}
                </motion.button>
              </li>
            );
          })}
        </ul>
      </motion.div>

      {/* scroll cue */}
      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          scrollToId("about");
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1 }}
        className="group absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.35em] text-mute transition-colors hover:text-white sm:bottom-9"
        aria-label="Scroll to About"
      >
        Scroll
        <span className="relative block h-9 w-px overflow-hidden bg-white/15">
          <motion.span
            className="absolute inset-x-0 top-0 block h-1/2 bg-white"
            animate={{ y: ["-100%", "220%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}
