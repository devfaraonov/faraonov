import { motion } from "framer-motion";
import { ArrowDown, Code2, MessageCircle } from "lucide-react";
import { FloatingShapes } from "@/components/hero/FloatingShapes";
import { MottoTerminal } from "@/components/hero/MottoTerminal";
import { Nickname } from "@/components/hero/Nickname";
import { Pyramid } from "@/components/hero/Pyramid";
import { Magnetic } from "@/components/ui/Magnetic";
import { useMotionPrefs } from "@/context/MotionProvider";
import { useParallax } from "@/hooks/useParallax";
import { useI18n } from "@/i18n/I18nProvider";
import { scrollToSection } from "@/lib/scroll";

/** Перспективный «пол» из светящейся сетки, бесконечно едущий на зрителя. */
function GridFloor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] overflow-hidden"
      style={{
        perspective: 520,
        maskImage: "linear-gradient(to top, #000 0%, transparent 85%)",
        WebkitMaskImage: "linear-gradient(to top, #000 0%, transparent 85%)",
      }}
    >
      <div className="absolute inset-x-[-60%] top-0 h-[220%]" style={{ transform: "rotateX(72deg)", transformOrigin: "50% 0" }}>
        <div className="grid-floor h-full w-full opacity-60" style={{ animation: "floor-move 2.4s linear infinite" }} />
      </div>
    </div>
  );
}

function ScrollIndicator() {
  const { t } = useI18n();
  const { calm } = useMotionPrefs();
  return (
    <button
      type="button"
      onClick={() => scrollToSection("about", calm)}
      className="group mx-auto mt-12 flex min-h-12 flex-col items-center gap-3 rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.3em] text-ash-2 transition hover:text-snow"
      aria-label={t.hero.scroll}
    >
      <span className="relative block h-11 w-7 rounded-full border border-white/40 transition group-hover:border-white">
        <span
          className="absolute left-1/2 top-2 h-2 w-1 -translate-x-1/2 rounded-full bg-white"
          style={{ animation: "float-y 1.6s ease-in-out infinite" }}
        />
      </span>
      {t.hero.scroll}
    </button>
  );
}

export function Hero() {
  const { t } = useI18n();
  const { calm } = useMotionPrefs();
  const pyr = useParallax(18);
  const roleParts = t.hero.role.split(" / ");

  return (
    <section
      id="top"
      aria-label="faraonov"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-5 pb-10 pt-28 sm:px-8"
    >
      {/* Световые источники */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-10%] h-[70vmax] w-[70vmax] -translate-x-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(255,255,255,0.09), transparent 60%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[10%] top-[40%] h-[40vmax] w-[40vmax] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(159,208,255,0.07), transparent 65%)" }}
      />

      <GridFloor />

      {/* Пирамида за текстом */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[44%] scale-[0.62] opacity-70 sm:scale-90 lg:scale-[1.15]"
        style={{ x: pyr.x, y: pyr.y }}
      >
        <Pyramid />
      </motion.div>

      <FloatingShapes />

      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
        <motion.p
          className="mb-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.3em] text-ash-2 sm:text-xs"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <span aria-hidden="true" className="h-px w-8 bg-white/50" />
          {"// "}
          {t.hero.eyebrow}
          <span aria-hidden="true" className="h-px w-8 bg-white/50" />
        </motion.p>

        <Nickname />

        <motion.p
          className="mx-auto mt-6 max-w-3xl font-mono text-[11px] uppercase leading-relaxed tracking-[0.16em] text-snow sm:text-sm sm:tracking-[0.22em]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9 }}
        >
          {roleParts.map((part, i) => (
            <span key={part}>
              {i > 0 && (
                <span aria-hidden="true" className="mx-2 text-ash">
                  /
                </span>
              )}
              <span className={i === 0 ? "" : "text-ash-2"}>{part}</span>
            </span>
          ))}
        </motion.p>

        <motion.p
          className="mx-auto mt-4 max-w-xl text-base text-ash-2 sm:text-lg"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05 }}
        >
          {t.hero.description}
        </motion.p>

        <motion.div
          className="mt-10 sm:mt-12"
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <MottoTerminal />
        </motion.div>

        <motion.div
          className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.5 }}
        >
          <Magnetic>
            <a
              href="#languages"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("languages", calm);
              }}
              className="btn-sheen inline-flex min-h-12 items-center gap-2.5 rounded-full bg-snow px-6 text-sm font-semibold text-ink shadow-[0_0_40px_rgba(255,255,255,0.35)] transition hover:shadow-[0_0_60px_rgba(255,255,255,0.55)]"
            >
              <Code2 size={17} aria-hidden="true" />
              {t.hero.ctaLanguages}
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#contacts"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("contacts", calm);
              }}
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-white/25 bg-white/[0.04] px-6 text-sm font-semibold text-snow transition hover:border-white/70 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(255,255,255,0.15)]"
            >
              <MessageCircle size={17} aria-hidden="true" />
              {t.hero.ctaContacts}
            </a>
          </Magnetic>
        </motion.div>

        <p className="mt-6 hidden font-mono text-[11px] tracking-[0.2em] text-ash [@media(hover:hover)]:block">
          <ArrowDown size={11} className="mr-2 inline -translate-y-px" aria-hidden="true" />
          {t.hero.hoverHint}
        </p>

        <ScrollIndicator />
      </div>
    </section>
  );
}
