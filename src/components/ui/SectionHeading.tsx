import { motion } from "framer-motion";

interface SectionHeadingProps {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  intro?: string;
}

/**
 * Заголовок раздела: номер, рисующаяся линия, заголовок со «шторкой» по словам.
 * Служит «переходом» между разделами.
 */
export function SectionHeading({ id, index, eyebrow, title, intro }: SectionHeadingProps) {
  const words = title.split(" ");
  return (
    <header className="mb-10 sm:mb-14">
      <div className="mb-6 flex items-center gap-4 font-mono text-xs uppercase tracking-[0.25em] text-ash-2">
        <span className="text-snow">{index}</span>
        <motion.span
          aria-hidden="true"
          className="relative block h-px flex-1 origin-left bg-gradient-to-r from-white/70 via-white/20 to-transparent"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
        />
        <span>{eyebrow}</span>
      </div>

      <h2
        id={id}
        className="font-display text-[clamp(1.85rem,5.4vw,4.25rem)] font-semibold leading-[1.08] tracking-tight text-snow"
        style={{ textWrap: "balance" }}
      >
        {words.map((word, i) => (
          <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: "110%" }}
              whileInView={{ y: "0%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
            >
              {word}
              {i < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        ))}
      </h2>

      {intro && (
        <motion.p
          className="mt-5 max-w-2xl text-base text-ash-2 sm:text-lg"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {intro}
        </motion.p>
      )}
    </header>
  );
}
