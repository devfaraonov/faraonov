import { useMemo, useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

interface ScrollTextProps {
  /** Paragraphs. Wrap phrases in **double asterisks** to emphasise them. */
  paragraphs: string[];
  reduce: boolean;
}

interface Word {
  text: string;
  em: boolean;
  index: number;
}

function parse(paragraphs: string[]): Word[][] {
  let index = 0;
  return paragraphs.map((p) =>
    p
      .split("**")
      .flatMap((chunk, i) =>
        chunk
          .split(/\s+/)
          .filter(Boolean)
          .map((text) => ({ text, em: i % 2 === 1, index: index++ })),
      ),
  );
}

function WordSpan({
  word,
  total,
  progress,
  reduce,
}: {
  word: Word;
  total: number;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const start = (word.index / total) * 0.85;
  const end = start + 0.12;
  const opacity = useTransform(progress, [start, end], [0.16, 1]);
  const underline = useTransform(progress, [end, end + 0.08], ["0% 1px", "100% 1px"]);

  return (
    <motion.span
      style={{
        opacity: reduce ? 1 : opacity,
        ...(word.em
          ? {
              backgroundImage: "linear-gradient(#fff,#fff)",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "0 100%",
              backgroundSize: reduce ? "100% 1px" : underline,
              paddingBottom: 2,
            }
          : null),
      }}
      className={word.em ? "text-white" : undefined}
    >
      {word.text}{" "}
    </motion.span>
  );
}

/** Words light up as the paragraph scrolls through the viewport. */
export function ScrollText({ paragraphs, reduce }: ScrollTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const parsed = useMemo(() => parse(paragraphs), [paragraphs]);
  const total = parsed.reduce((n, p) => n + p.length, 0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.82", "end 0.6"] });

  return (
    <div ref={ref} className="space-y-7">
      {parsed.map((words, pi) => (
        <p key={pi} className="text-[1.15rem] leading-[1.7] text-mute sm:text-[1.45rem] sm:leading-[1.65]">
          {words.map((w) => (
            <WordSpan key={w.index} word={w} total={total} progress={scrollYProgress} reduce={reduce} />
          ))}
        </p>
      ))}
    </div>
  );
}
