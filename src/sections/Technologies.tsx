import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, useReducedMotion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TECH_BY_ID, type TechId } from "@/data/technologies";
import { usePointerParallax } from "@/hooks/usePointer";
import { OPEN_TECH_EVENT } from "@/utils/events";
import { TechCard, type TechLayout } from "./technologies/TechCard";
import { TechModal } from "./technologies/TechModal";

/**
 * Array order = mobile/tablet order (pairs of small cards sit next to large ones).
 * l / t = desktop positions inside the 1200×820 stage.
 */
const LAYOUT: TechLayout[] = [
  { id: "cpp", size: "lg", l: "2%", t: "1%", dx: 16, dy: 20, rot: 2.5, dur: 19, delay: 0, depth: 20 },
  { id: "python", size: "md", l: "34%", t: "0%", dx: -14, dy: 16, rot: 2, dur: 22, delay: 6, depth: 34 },
  { id: "luau", size: "sm", l: "3%", t: "34%", dx: 12, dy: 18, rot: 3, dur: 17, delay: 3, depth: 48 },
  { id: "javascript", size: "lg", l: "65%", t: "4%", dx: -18, dy: 22, rot: 2.5, dur: 21, delay: 9, depth: 18 },
  { id: "lua", size: "sm", l: "24%", t: "40%", dx: 14, dy: -16, rot: 3.5, dur: 16, delay: 12, depth: 44 },
  { id: "csharp", size: "md", l: "43%", t: "26%", dx: 16, dy: 18, rot: 2, dur: 23, delay: 4, depth: 28 },
  { id: "typescript", size: "lg", l: "66%", t: "43%", dx: -14, dy: 18, rot: 2.5, dur: 20, delay: 14, depth: 22 },
  { id: "java", size: "md", l: "9%", t: "63%", dx: 18, dy: 14, rot: 2, dur: 24, delay: 8, depth: 38 },
  { id: "html", size: "md", l: "38%", t: "65%", dx: -16, dy: 16, rot: 3, dur: 18, delay: 2, depth: 30 },
];

export function Technologies() {
  const reduce = !!useReducedMotion();
  const { x: px, y: py } = usePointerParallax(40, 20);
  const [openId, setOpenId] = useState<TechId | null>(null);

  const close = useCallback(() => setOpenId(null), []);

  useEffect(() => {
    const handler = (e: Event) => setOpenId((e as CustomEvent<TechId>).detail);
    window.addEventListener(OPEN_TECH_EVENT, handler);
    return () => window.removeEventListener(OPEN_TECH_EVENT, handler);
  }, []);

  return (
    <section
      id="technologies"
      aria-labelledby="tech-title"
      className="relative px-5 py-28 sm:px-8 sm:py-40"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="02"
          eyebrow="Technologies"
          title="Tools of the Craft."
          subtitle="Different languages. One direction — endless possibilities."
          id="tech-title"
        />

        <Reveal delay={0.1} className="mt-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-mute">
          <span className="relative flex h-1.5 w-1.5">
            <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-white" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-white" />
          </span>
          Currently exploring — tap a card to look closer
        </Reveal>

        <ul
          aria-label="Technologies I'm exploring"
          className="relative mt-14 grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:mt-20 lg:grid-cols-3 xl:block xl:h-[820px]"
        >
          {/* decorative orbit behind the cards (desktop) */}
          <li aria-hidden className="pointer-events-none absolute inset-0 hidden list-none xl:block">
            <svg viewBox="0 0 1200 820" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
              <ellipse cx="600" cy="410" rx="520" ry="330" fill="none" stroke="rgba(255,255,255,0.05)" strokeDasharray="2 9" />
              <ellipse cx="600" cy="410" rx="340" ry="200" fill="none" stroke="rgba(255,255,255,0.04)" />
              <line x1="0" y1="410" x2="1200" y2="410" stroke="rgba(255,255,255,0.03)" />
              <line x1="600" y1="0" x2="600" y2="820" stroke="rgba(255,255,255,0.03)" />
            </svg>
          </li>
          {LAYOUT.map((layout, i) => (
            <TechCard
              key={layout.id}
              tech={TECH_BY_ID[layout.id]}
              layout={layout}
              number={i + 1}
              order={i}
              px={px}
              py={py}
              reduce={reduce}
              onOpen={setOpenId}
            />
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {openId && <TechModal key="tech-modal" techId={openId} onClose={close} onNavigate={setOpenId} />}
      </AnimatePresence>
    </section>
  );
}
