import { motion } from "motion/react";
import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  id?: string;
  className?: string;
  align?: "left" | "center";
}

/** Masked word-by-word title reveal with a drawn index line. */
export function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
  id,
  className,
  align = "left",
}: SectionHeadingProps) {
  const words = title.split(" ");
  return (
    <header className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <div
        className={cn(
          "mb-6 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.3em] text-mute",
          align === "center" && "justify-center",
        )}
      >
        <span className="text-white">{index}</span>
        <motion.span
          aria-hidden
          className="h-px w-14 origin-left bg-white/30"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
        <span>{eyebrow}</span>
      </div>
      <h2
        id={id}
        className="font-display text-[clamp(2.4rem,6.5vw,5rem)] font-bold leading-[1.02] tracking-[-0.03em]"
      >
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-top">
            <motion.span
              className="inline-block"
              initial={{ y: "110%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.9, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
            >
              {w}
              {i < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        ))}
      </h2>
      {subtitle && (
        <Reveal delay={0.25} className="mt-6">
          <p className="max-w-xl text-base leading-relaxed text-mute sm:text-lg">{subtitle}</p>
        </Reveal>
      )}
    </header>
  );
}
