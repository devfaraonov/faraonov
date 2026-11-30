import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlowCard } from "@/components/ui/GlowCard";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Minimal geometric motifs, drawn when scrolled into view. */
function CuriosityMark() {
  return (
    <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none" stroke="currentColor" aria-hidden>
      {[48, 34, 20].map((r, i) => (
        <motion.circle
          key={r}
          cx="60"
          cy="60"
          r={r}
          strokeOpacity={0.55 - i * 0.12}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.3 + i * 0.2, ease: EASE }}
        />
      ))}
      <g className="spin-slow" style={{ transformOrigin: "60px 60px", ...({ "--dur": "14s" } as CSSProperties) }}>
        <circle cx="60" cy="12" r="3" fill="currentColor" stroke="none" />
      </g>
      <circle cx="60" cy="60" r="2.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ConsistencyMark() {
  return (
    <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none" stroke="currentColor" aria-hidden>
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.line
          key={i}
          x1={14 + i * 18}
          x2={14 + i * 18}
          y1="96"
          y2="24"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity={0.3 + i * 0.12}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 + i * 0.12, ease: EASE }}
        />
      ))}
    </svg>
  );
}

function ProgressMark() {
  return (
    <svg viewBox="0 0 120 120" className="h-24 w-24" fill="none" stroke="currentColor" aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <motion.rect
          key={i}
          x={14 + i * 24}
          y={90 - (i + 1) * 17}
          width="18"
          height={(i + 1) * 17}
          rx="2"
          strokeOpacity={0.3 + i * 0.18}
          style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.4 + i * 0.15, ease: EASE }}
        />
      ))}
      <motion.path
        d="M14 100 L106 100"
        strokeOpacity="0.3"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
      />
    </svg>
  );
}

const PRINCIPLES: { n: number; title: string; text: string; mark: ReactNode }[] = [
  {
    n: 1,
    title: "Curiosity",
    text: "Always ask how things work. Understanding is the beginning of creation.",
    mark: <CuriosityMark />,
  },
  {
    n: 2,
    title: "Consistency",
    text: "Small steps, repeated every day, eventually lead to something extraordinary.",
    mark: <ConsistencyMark />,
  },
  {
    n: 3,
    title: "Progress",
    text: "There is always something new to learn. The journey never really ends.",
    mark: <ProgressMark />,
  },
];

/** 00 → 0N counter */
function RollNumber({ to, reduce }: { to: number; reduce: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const [v, setV] = useState(reduce ? to : 0);

  useEffect(() => {
    if (!inView || reduce) {
      if (reduce) setV(to);
      return;
    }
    const c = animate(0, to, {
      duration: 1.1,
      delay: 0.25 * to,
      ease: "easeOut",
      onUpdate: (x) => setV(Math.round(x)),
    });
    return () => c.stop();
  }, [inView, to, reduce]);

  return (
    <span ref={ref} className="tabular-nums">
      {String(v).padStart(2, "0")}
    </span>
  );
}

export function Mindset() {
  const reduce = !!useReducedMotion();

  return (
    <section id="mindset" aria-labelledby="mindset-title" className="relative px-5 py-28 sm:px-8 sm:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHeading index="04" eyebrow="Philosophy" title="The Mindset." id="mindset-title" />

        <div className="relative mt-16 lg:mt-24">
          {/* connecting line with nodes */}
          <div aria-hidden className="absolute left-0 right-0 top-0 hidden md:block">
            <motion.div
              className="h-px origin-left bg-gradient-to-r from-white/40 via-white/15 to-transparent"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.8, ease: EASE }}
            />
          </div>

          <ol className="grid gap-5 pt-0 md:grid-cols-3 md:pt-10">
            {PRINCIPLES.map((p, i) => (
              <motion.li
                key={p.n}
                className="relative list-none"
                initial={{ opacity: 0, y: 70, filter: "blur(10px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "0px 0px -12% 0px" }}
                transition={{ duration: 1.1, delay: i * 0.18, ease: EASE }}
              >
                <span
                  aria-hidden
                  className="absolute -top-[2.65rem] left-6 hidden h-2 w-2 rounded-full bg-white shadow-[0_0_14px_#fff] md:block"
                />
                <motion.div whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 260, damping: 22 }} className="h-full">
                  <GlowCard className="group flex h-full flex-col rounded-3xl p-7 sm:p-9">
                    <div className="flex items-start justify-between">
                      <span className="font-display text-6xl font-extrabold leading-none tracking-tighter text-outline sm:text-7xl">
                        <RollNumber to={p.n} reduce={reduce} />
                      </span>
                      <span className="text-white/70 transition-all duration-700 group-hover:scale-110 group-hover:text-white">
                        {p.mark}
                      </span>
                    </div>
                    <div className="mt-12 flex-1">
                      <h3 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{p.title}</h3>
                      <motion.span
                        aria-hidden
                        className="mt-5 block h-px w-12 origin-left bg-white/60"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: 0.5 + i * 0.18, ease: EASE }}
                      />
                      <p className="mt-5 text-[15px] leading-relaxed text-mute sm:text-base">{p.text}</p>
                    </div>
                  </GlowCard>
                </motion.div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
