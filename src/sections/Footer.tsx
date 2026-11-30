import { motion } from "motion/react";
import { PHRASE } from "@/config/profile";
import { scrollToId } from "@/hooks/useActiveSection";
import { getCurrentYear } from "@/utils/age";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Footer() {
  const year = getCurrentYear();

  return (
    <footer className="relative px-5 pb-10 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          aria-hidden
          className="h-px origin-center bg-gradient-to-r from-transparent via-white/30 to-transparent"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: EASE }}
        />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -5% 0px" }}
          transition={{ duration: 1, ease: EASE }}
          className="grid items-center gap-5 pt-9 text-center font-mono text-[11px] tracking-[0.12em] text-mute md:grid-cols-3 md:text-left"
        >
          <p>
            © <span className="tabular-nums">{year}</span> <span className="text-white">faraonov</span>
          </p>
          <p className="text-center">
            <button
              type="button"
              onClick={() => scrollToId("top")}
              className="group inline-flex items-center gap-2 uppercase tracking-[0.3em] text-white/80 transition-colors hover:text-white"
              aria-label="Built with curiosity — back to top"
            >
              Built with curiosity.
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 -translate-y-px transition-transform duration-500 group-hover:-translate-y-1" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <path d="M12 19V5M6 11l6-6 6 6" />
              </svg>
            </button>
          </p>
          <p className="md:text-right">{PHRASE}</p>
        </motion.div>
      </div>
    </footer>
  );
}
