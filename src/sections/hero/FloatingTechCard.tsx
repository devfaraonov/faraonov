import type { CSSProperties } from "react";
import { motion, useTransform, type MotionValue } from "motion/react";
import { cn } from "@/utils/cn";
import type { Tech } from "@/data/technologies";

export interface HeroCardConfig {
  id: Tech["id"];
  side: "l" | "r";
  x: string;
  y: string;
  dx: number;
  dy: number;
  rot: number;
  dur: number;
  delay: number;
  depth: number;
  size: "sm" | "md" | "lg";
}

const SIZE = {
  sm: "px-3 py-2 text-[12px]",
  md: "px-4 py-2.5 text-[14px]",
  lg: "px-5 py-3 text-[17px]",
};

interface Props {
  tech: Tech;
  cfg: HeroCardConfig;
  index: number;
  px: MotionValue<number>;
  py: MotionValue<number>;
  reduce: boolean;
  onOpen: (id: Tech["id"]) => void;
}

/** Desktop-only floating chip: parallax layer → CSS drift layer → hover/entrance layer. */
export function FloatingTechCard({ tech, cfg, index, px, py, reduce, onOpen }: Props) {
  const tx = useTransform(px, (v) => (reduce ? 0 : v * cfg.depth));
  const ty = useTransform(py, (v) => (reduce ? 0 : v * cfg.depth));

  const pos: CSSProperties = {
    top: cfg.y,
    [cfg.side === "l" ? "left" : "right"]: cfg.x,
  };

  return (
    <motion.div
      style={{ ...pos, x: tx, y: ty }}
      className="absolute z-10 hidden hover:z-30 focus-within:z-30 xl:block"
    >
      <div
        className="drift"
        style={
          {
            "--dx": `${cfg.dx}px`,
            "--dy": `${cfg.dy}px`,
            "--rot": `${cfg.rot}deg`,
            "--dur": `${cfg.dur}s`,
            "--delay": `-${cfg.delay}s`,
          } as CSSProperties
        }
      >
        <motion.button
          type="button"
          onClick={() => onOpen(tech.id)}
          aria-label={`${tech.name} — ${tech.blurb} Open details`}
          initial={{ opacity: 0, scale: 0.5, y: 36, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.1, delay: 1.0 + index * 0.11, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.14 }}
          whileTap={{ scale: 0.95 }}
          className={cn(
            "group relative flex items-center gap-2.5 rounded-2xl font-mono font-medium text-white/85",
            "glass transition-[border-color,box-shadow,color] duration-500",
            "hover:border-white/40 hover:text-white hover:shadow-[0_0_40px_-6px_rgba(255,255,255,0.35)]",
            SIZE[cfg.size],
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white/50 transition-colors group-hover:bg-white group-hover:shadow-[0_0_10px_#fff]" />
          {tech.name}
          <span
            className={cn(
              "pointer-events-none absolute top-[calc(100%+12px)] w-52 rounded-xl border border-white/15 bg-black/85 p-3.5 text-left backdrop-blur-xl",
              "translate-y-1.5 scale-95 opacity-0 transition-all duration-300 ease-out",
              "group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100",
              "group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100",
              cfg.side === "l" ? "left-0" : "right-0",
            )}
          >
            <span className="block text-[10px] uppercase tracking-[0.2em] text-mute">{tech.kind}</span>
            <span className="mt-1.5 block font-sans text-[13px] font-normal leading-snug text-white">
              {tech.blurb}
            </span>
            <span className="mt-2 block text-[10px] text-white/40">click for details →</span>
          </span>
        </motion.button>
      </div>
    </motion.div>
  );
}
