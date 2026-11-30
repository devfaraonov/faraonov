import type { CSSProperties, PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { cn } from "@/utils/cn";
import type { Tech, TechId } from "@/data/technologies";

export interface TechLayout {
  id: TechId;
  size: "sm" | "md" | "lg";
  /** desktop absolute position */
  l: string;
  t: string;
  dx: number;
  dy: number;
  rot: number;
  dur: number;
  delay: number;
  depth: number;
}

const GLYPH: Record<TechId, string> = {
  cpp: "C++",
  python: "Py",
  javascript: "JS",
  luau: "Lu",
  lua: "La",
  csharp: "C#",
  typescript: "TS",
  java: "Ja",
  html: "</>",
};

const WRAP: Record<TechLayout["size"], string> = {
  lg: "col-span-2 sm:col-span-2 lg:col-span-1 xl:w-[300px]",
  md: "xl:w-[240px]",
  sm: "xl:w-[190px]",
};

const BOX: Record<TechLayout["size"], string> = {
  lg: "min-h-[10rem] lg:min-h-[12.5rem] p-6",
  md: "min-h-[9rem] lg:min-h-[9.5rem] p-5",
  sm: "min-h-[8.5rem] lg:min-h-[8.5rem] p-5",
};

const NAME: Record<TechLayout["size"], string> = {
  lg: "text-3xl sm:text-4xl",
  md: "text-2xl sm:text-3xl",
  sm: "text-2xl",
};

interface Props {
  tech: Tech;
  layout: TechLayout;
  number: number;
  px: MotionValue<number>;
  py: MotionValue<number>;
  reduce: boolean;
  onOpen: (id: TechId) => void;
  order: number;
}

export function TechCard({ tech, layout, number, px, py, reduce, onOpen, order }: Props) {
  const tx = useTransform(px, (v) => (reduce ? 0 : v * layout.depth));
  const ty = useTransform(py, (v) => (reduce ? 0 : v * layout.depth));

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 220, damping: 20 });
  const sry = useSpring(ry, { stiffness: 220, damping: 20 });

  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
    if (reduce || e.pointerType === "touch") return;
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 12);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 12);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  const wrapStyle = {
    "--l": layout.l,
    "--t": layout.t,
    x: tx,
    y: ty,
  } as unknown as CSSProperties;

  return (
    <motion.li
      style={wrapStyle}
      className={cn("relative list-none xl:absolute xl:left-[var(--l)] xl:top-[var(--t)] hover:z-20 focus-within:z-20", WRAP[layout.size])}
    >
      <div
        className="drift tech-float"
        style={
          {
            "--dx": `calc(${layout.dx}px * var(--amp))`,
            "--dy": `calc(${layout.dy}px * var(--amp))`,
            "--rot": `calc(${layout.rot}deg * var(--amp))`,
            "--dur": `${layout.dur}s`,
            "--delay": `-${layout.delay}s`,
          } as CSSProperties
        }
      >
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.88, rotate: layout.rot * 0.6 }}
          whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ duration: 1.1, delay: (order % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
          style={{ perspective: 900 }}
        >
          <motion.button
            type="button"
            onClick={() => onOpen(tech.id)}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            aria-haspopup="dialog"
            aria-label={`${tech.name} — ${tech.kind}. Open details`}
            style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className={cn(
              "glow-card glass group flex w-full cursor-pointer flex-col justify-between rounded-3xl text-left",
              BOX[layout.size],
            )}
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-5 -right-1 select-none font-display text-[6.5rem] font-extrabold leading-none tracking-tighter text-outline opacity-70 transition-all duration-700 group-hover:-translate-y-2 group-hover:opacity-100"
            >
              {GLYPH[tech.id]}
            </span>

            <span className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.28em] text-mute">
              <span>{String(number).padStart(2, "0")}</span>
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 text-white/40 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden
              >
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </span>

            <span className="relative mt-8 block">
              <span className={cn("block font-display font-bold leading-none tracking-tight", NAME[layout.size])}>
                {tech.name}
              </span>
              <span className="mt-2 block text-xs text-mute">{tech.kind}</span>
              {layout.size !== "sm" && (
                <span className="mt-3 block max-h-0 overflow-hidden font-mono text-[10px] uppercase tracking-[0.18em] text-white/60 opacity-0 transition-all duration-500 group-hover:max-h-6 group-hover:opacity-100">
                  {tech.origin}
                </span>
              )}
            </span>
          </motion.button>
        </motion.div>
      </div>
    </motion.li>
  );
}
