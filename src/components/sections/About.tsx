import { animate } from "framer-motion";
import { Compass, Cpu, Plus, TrendingUp, type LucideIcon } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tooltip } from "@/components/ui/Tooltip";
import { TiltCard } from "@/components/ui/TiltCard";
import { SITE } from "@/config/site";
import { useMotionPrefs } from "@/context/MotionProvider";
import { useAge } from "@/hooks/useAge";
import { useInView } from "@/hooks/useInView";
import { useI18n } from "@/i18n/I18nProvider";

const CARD_ICONS: LucideIcon[] = [Compass, Cpu, TrendingUp];

/** Число, которое «набегает» от 0 до значения, когда блок появляется на экране. */
function CountUp({ value }: { value: number }) {
  const { calm } = useMotionPrefs();
  const [ref, inView] = useInView<HTMLSpanElement>("0px");
  const textRef = useRef<HTMLSpanElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    if (calm || done.current) {
      el.textContent = String(value);
      return;
    }
    if (!inView) return;
    done.current = true;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [value, inView, calm]);

  return (
    <span ref={ref}>
      <span ref={textRef}>0</span>
    </span>
  );
}

function ProfileCard() {
  const { t } = useI18n();
  const age = useAge();
  const p = t.about.profile;
  const rows: Array<[string, string]> = [
    [p.location, p.locationValue],
    [p.focus, p.focusValue],
    [p.learning, p.learningValue],
    [p.goal, p.goalValue],
    [p.status, p.statusValue],
  ];

  return (
    <TiltCard className="neon-frame glass rounded-3xl" max={6}>
      <div className="overflow-hidden rounded-3xl">
        <div className="flex items-center gap-3 border-b border-white/10 bg-black/30 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ash-2">
          <span className="flex gap-1.5" aria-hidden="true">
            <i className="h-2 w-2 rounded-full bg-white/70" />
            <i className="h-2 w-2 rounded-full bg-white/30" />
            <i className="h-2 w-2 rounded-full bg-white/15" />
          </span>
          {p.file}
        </div>

        <div className="relative px-6 pb-6 pt-7 sm:px-8">
          {/* Большой возраст: считается автоматически из SITE.birthDate */}
          <div className="mb-6 flex items-end gap-4">
            <Tooltip label={p.ageTip}>
              <span className="font-display text-[5.5rem] font-bold leading-none tracking-tighter text-snow glow-text sm:text-[7rem]">
                <CountUp value={age} />
              </span>
            </Tooltip>
            <div className="pb-3 font-mono text-xs uppercase tracking-[0.25em] text-ash-2">
              <span className="block text-snow">{p.ageUnit}</span>
              {p.age}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-6 top-7 h-20 w-20 rounded-full border border-dashed border-white/25"
              style={{ animation: "spin-slow 30s linear infinite" }}
            >
              <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_#fff]" />
            </div>
          </div>

          <dl className="divide-y divide-white/10 border-t border-white/10 font-mono text-sm">
            {rows.map(([key, value]) => (
              <div key={key} className="grid grid-cols-[6.5rem_1fr] gap-3 py-3 sm:grid-cols-[8rem_1fr]">
                <dt className="text-ash">{key}</dt>
                <dd className="min-w-0 break-words text-mist">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 font-mono text-xs text-ash" aria-hidden="true">
            <span className="text-snow">$</span> whoami → {SITE.nickname}
            <span className="caret ml-1" />
          </p>
        </div>
      </div>
    </TiltCard>
  );
}

interface CardProps {
  index: number;
  title: string;
  text: string;
  detail: string;
}

function ValueCard({ index, title, text, detail }: CardProps) {
  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState(false);
  const panelId = useId();
  const Icon = CARD_ICONS[index];
  const open = pinned || hovered;

  return (
    <TiltCard className="h-full" max={8}>
      <article
        className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border p-6 transition-[border-color,box-shadow,background-color] duration-500 sm:p-7 ${
          open
            ? "border-white/45 bg-white/[0.06] shadow-[0_0_60px_rgba(255,255,255,0.12)]"
            : "border-white/10 bg-white/[0.025] hover:border-white/30"
        }`}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
      >
        {/* Огромный номер на фоне */}
        <span
          aria-hidden="true"
          className="text-outline pointer-events-none absolute -right-2 -top-4 select-none font-display text-[7rem] font-bold leading-none opacity-30 transition duration-500 group-hover:opacity-60"
        >
          0{index + 1}
        </span>

        <div className="relative mb-12 flex items-center gap-4">
          <span className="relative grid h-14 w-14 place-items-center rounded-2xl border border-white/20 bg-black/40">
            <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-2xl border border-white/40"
              style={{ animation: open ? "pulse-ring 1.8s ease-out infinite" : "none" }}
            />
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-ash-2">0{index + 1} —</span>
        </div>

        <h3 className="relative font-display text-xl font-semibold tracking-tight text-snow sm:text-2xl">{title}</h3>
        <p className="relative mt-3 text-[15px] leading-relaxed text-ash-2">{text}</p>

        <div
          id={panelId}
          className="relative grid transition-[grid-template-rows,opacity] duration-500 ease-out"
          style={{ gridTemplateRows: open ? "1fr" : "0fr", opacity: open ? 1 : 0 }}
        >
          <div className="overflow-hidden">
            <p className="mt-4 border-l border-white/40 pl-4 text-[15px] italic leading-relaxed text-mist">{detail}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPinned((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`${title}: ${open ? "−" : "+"}`}
          className="relative mt-auto ml-auto grid h-11 w-11 place-items-center self-end rounded-full border border-white/20 text-snow transition hover:border-white/70 hover:bg-white/10"
          style={{ marginTop: "1.5rem" }}
        >
          <Plus
            size={18}
            aria-hidden="true"
            className="transition-transform duration-500"
            style={{ transform: open ? "rotate(135deg)" : "rotate(0deg)" }}
          />
        </button>
      </article>
    </TiltCard>
  );
}

export function About() {
  const { t } = useI18n();
  const a = t.about;

  return (
    <section id="about" aria-labelledby="about-title" className="relative z-10 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="about-title" index={a.index} eyebrow={a.eyebrow} title={a.title} />

        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-balance text-[clamp(1.25rem,2.6vw,1.9rem)] font-medium leading-snug text-snow">
                {a.lead1}
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-ash-2 sm:text-lg">{a.lead2}</p>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="lg:col-span-5">
            <ProfileCard />
          </Reveal>
        </div>

        <Reveal className="mt-16 sm:mt-20">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.25em] text-ash">{a.cardHint}</p>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {a.cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 0.1} className="h-full">
              <ValueCard index={i} {...card} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
