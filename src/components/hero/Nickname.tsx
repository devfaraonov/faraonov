import { motion, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SITE } from "@/config/site";
import { pointer } from "@/lib/pointer";

const GLYPHS = "01{}<>/;=+*#$%";

/** Одна буква: при наведении/касании ненадолго «рассыпается» в случайные символы. */
function Letter({ char, index }: { char: string; index: number }) {
  const [glyph, setGlyph] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearInterval(timer.current), []);

  const scramble = () => {
    if (timer.current) return;
    let step = 0;
    timer.current = window.setInterval(() => {
      step += 1;
      if (step > 7) {
        window.clearInterval(timer.current);
        timer.current = undefined;
        setGlyph(null);
        return;
      }
      setGlyph(GLYPHS[Math.floor(Math.random() * GLYPHS.length)]);
    }, 45);
  };

  return (
    <span
      className="inline-block"
      style={{ animation: `letter-in 1s var(--ease-out-expo) ${0.15 + index * 0.08}s both`, transformOrigin: "50% 100%" }}
      onPointerEnter={scramble}
    >
      <span className="relative inline-block">
        <span
          className="text-sweep inline-block"
          style={{ animationDelay: `${index * 0.14}s`, opacity: glyph ? 0 : 1 }}
        >
          {char}
        </span>
        {glyph && (
          <span className="absolute inset-0 text-center font-mono font-medium text-snow/90 glow-text">{glyph}</span>
        )}
      </span>
    </span>
  );
}

/**
 * Крупный ник: буквы появляются по очереди, по ним проходит световая волна,
 * а всё слово объёмно наклоняется вслед за курсором.
 */
export function Nickname() {
  const rotX = useSpring(useTransform(pointer.ny, (v) => v * -9), { stiffness: 90, damping: 20 });
  const rotY = useSpring(useTransform(pointer.nx, (v) => v * 12), { stiffness: 90, damping: 20 });
  const letters = SITE.nickname.split("");

  return (
    <h1 className="m-0 leading-none">
      <span className="sr-only-text">{SITE.nickname}</span>
      <motion.span
        aria-hidden="true"
        className="glow-text block select-none font-display text-[clamp(2.5rem,12vw,10rem)] font-bold leading-[1.05] tracking-[-0.04em]"
        style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 900 }}
      >
        {letters.map((char, i) => (
          <Letter key={i} char={char} index={i} />
        ))}
      </motion.span>
    </h1>
  );
}
