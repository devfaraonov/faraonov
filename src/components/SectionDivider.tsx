import { motion } from "motion/react";

/** Soft transition between sections: a drawn hairline with a travelling tick. */
export function SectionDivider() {
  return (
    <div aria-hidden className="relative mx-auto h-px w-full max-w-7xl px-5 sm:px-8">
      <motion.div
        className="h-px origin-left bg-gradient-to-r from-transparent via-white/20 to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, margin: "0px 0px -20% 0px" }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
