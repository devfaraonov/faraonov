import type { ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/utils/cn";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "p" | "span";
}

/** Fade + rise + de-blur when scrolled into view. Plays once. */
export function Reveal({ children, delay = 0, y = 28, className, as = "div" }: RevealProps) {
  const Comp = motion[as];
  return (
    <Comp
      className={cn(className)}
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  );
}
