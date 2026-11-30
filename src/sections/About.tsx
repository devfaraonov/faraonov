import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollText } from "@/components/ui/ScrollText";
import { GlowCard } from "@/components/ui/GlowCard";
import { Reveal } from "@/components/ui/Reveal";
import { useAge } from "@/hooks/useAge";
import { cn } from "@/utils/cn";

const PARAGRAPHS = [
  "I'm a student with a **growing passion** for software engineering and the technology behind the digital world. Programming is more than writing code to me — it's a way to **turn ideas into something real.**",
  "I'm currently developing my knowledge, exploring different programming languages and learning how software systems work. My long-term goal is to **pursue software engineering at university** and grow into an experienced software engineer.",
  "I believe that every great engineer starts with **curiosity, consistency and the courage to learn something new.**",
];

function CountUp({ value, reduce }: { value: number; reduce: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const [shown, setShown] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setShown(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, reduce]);

  return (
    <span ref={ref} className="tabular-nums">
      {shown}
    </span>
  );
}

interface InfoCardProps {
  index: string;
  label: string;
  children: ReactNode;
  className?: string;
  delay?: number;
}

function InfoCard({ index, label, children, className, delay = 0 }: InfoCardProps) {
  return (
    <Reveal delay={delay} className={className}>
      <motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300, damping: 22 }} className="h-full">
        <GlowCard className="group flex h-full min-h-[8.5rem] flex-col justify-between rounded-2xl p-5 sm:p-6">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.28em] text-mute">
            <span>{label}</span>
            <span className="text-white/25 transition-colors duration-500 group-hover:text-white/70">{index}</span>
          </div>
          <div className="mt-6">{children}</div>
        </GlowCard>
      </motion.div>
    </Reveal>
  );
}

export function About() {
  const reduce = !!useReducedMotion();
  const age = useAge();

  return (
    <section id="about" aria-labelledby="about-title" className="relative px-5 py-28 sm:px-8 sm:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHeading index="01" eyebrow="About" title="Beyond the Code." id="about-title" />

        <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <ScrollText paragraphs={PARAGRAPHS} reduce={reduce} />
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:sticky lg:top-28">
              <InfoCard index="01" label="Nickname" delay={0}>
                <p className="font-display text-xl font-bold tracking-tight sm:text-2xl">faraonov</p>
              </InfoCard>

              <InfoCard index="02" label="Age" delay={0.08}>
                <p className="flex items-baseline gap-2 font-display text-4xl font-bold leading-none tracking-tight sm:text-5xl">
                  <CountUp value={age} reduce={reduce} />
                  <span className="font-mono text-[11px] font-normal uppercase tracking-[0.2em] text-mute">
                    years
                  </span>
                </p>
              </InfoCard>

              <InfoCard index="03" label="Location" delay={0.16}>
                <p className="font-display text-xl font-bold tracking-tight sm:text-2xl">Belarus</p>
              </InfoCard>

              <InfoCard index="04" label="Education" delay={0.24} className={cn("col-span-2")}>
                <p className="font-display text-lg font-bold leading-snug tracking-tight sm:text-xl">
                  School Student
                  <span className="font-medium text-mute"> — Future Software Engineering Student</span>
                </p>
              </InfoCard>

              <InfoCard index="05" label="Current Focus" delay={0.32} className="col-span-2">
                <p className="font-display text-lg font-bold leading-snug tracking-tight sm:text-xl">
                  Software Engineering &amp; Programming
                </p>
              </InfoCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
