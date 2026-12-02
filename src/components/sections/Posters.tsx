import { PosterFrame } from "@/components/posters/PosterFrame";
import { PosterLearn } from "@/components/posters/PosterLearn";
import { PosterNetwork } from "@/components/posters/PosterNetwork";
import { PosterThink } from "@/components/posters/PosterThink";
import { PosterTriple } from "@/components/posters/PosterTriple";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useI18n } from "@/i18n/I18nProvider";

export function Posters() {
  const { t } = useI18n();
  const p = t.posters;

  return (
    <section id="posters" aria-labelledby="posters-title" className="relative z-10 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="posters-title" index={p.index} eyebrow={p.eyebrow} title={p.title} intro={p.intro} />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <Reveal>
            <PosterFrame n={1} name={p.p1.name} hint={p.p1.hint} className="aspect-[4/5]">
              <PosterThink />
            </PosterFrame>
          </Reveal>
          <Reveal delay={0.1}>
            <PosterFrame n={2} name={p.p2.name} hint={p.p2.hint} className="aspect-[4/5]">
              <PosterNetwork />
            </PosterFrame>
          </Reveal>
          <Reveal delay={0.2} className="md:col-span-2 lg:col-span-1">
            <PosterFrame n={3} name={p.p3.name} hint={p.p3.hint} className="aspect-[4/5] md:aspect-[16/8] lg:aspect-[4/5]">
              <PosterLearn />
            </PosterFrame>
          </Reveal>
          <Reveal className="md:col-span-2 lg:col-span-3">
            <PosterFrame n={4} name={p.p4.name} hint={p.p4.hint} className="h-[34rem] sm:h-[30rem] lg:h-[28rem]">
              <PosterTriple />
            </PosterFrame>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
