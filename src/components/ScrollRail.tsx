import { motion, useScroll, useSpring } from "motion/react";
import { SECTIONS } from "@/config/profile";
import { scrollToId, useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/utils/cn";

const IDS = SECTIONS.map((s) => s.id);

/** Top progress hairline + right-side section rail (large screens). */
export function ScrollRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });
  const active = useActiveSection(IDS);

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]"
      />
      <nav
        aria-label="Page sections"
        className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 xl:flex"
      >
        {SECTIONS.map((s) => {
          const isActive = active === s.id;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(s.id);
              }}
              aria-label={s.label}
              aria-current={isActive ? "true" : undefined}
              className="group flex items-center gap-3"
            >
              <span
                className={cn(
                  "font-mono text-[10px] uppercase tracking-[0.25em] transition-all duration-500",
                  isActive
                    ? "translate-x-0 text-white opacity-100"
                    : "translate-x-2 text-mute opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
                )}
              >
                {s.label}
              </span>
              <span
                className={cn(
                  "block h-px bg-white transition-all duration-500",
                  isActive ? "w-8 opacity-100" : "w-3 opacity-30 group-hover:w-6 group-hover:opacity-70",
                )}
              />
            </a>
          );
        })}
      </nav>
    </>
  );
}
