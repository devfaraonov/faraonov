import { ArrowUpRight, Check, Copy, Layers } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Magnetic } from "@/components/ui/Magnetic";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { useToast } from "@/components/ui/Toast";
import { ContactIcon } from "@/components/ui/icons";
import { CONTACTS, SITE, type ContactConfig } from "@/config/site";
import { fmt, useI18n } from "@/i18n/I18nProvider";
import { copyText } from "@/lib/clipboard";

function ContactCard({ contact, index }: { contact: ContactConfig; index: number }) {
  const { t } = useI18n();
  const { notify } = useToast();
  const [copied, setCopied] = useState<"handle" | "link" | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async (what: "handle" | "link") => {
    const value = what === "handle" ? contact.handle : (contact.url ?? contact.handle);
    const ok = await copyText(value);
    if (!ok) {
      notify(t.contacts.copyFailed, "error");
      return;
    }
    notify(what === "handle" ? fmt(t.contacts.copiedHandle, { value }) : t.contacts.copiedLink, "success");
    setCopied(what);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(null), 1800);
  };

  const smallBtn =
    "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 text-snow transition hover:border-white/70 hover:bg-white/10";

  return (
    <Reveal delay={index * 0.1} className="h-full">
      <TiltCard className="h-full" max={7}>
        <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] p-6 transition-[border-color,box-shadow,background-color] duration-500 hover:border-white/50 hover:bg-white/[0.05] hover:shadow-[0_0_70px_rgba(255,255,255,0.12)] focus-within:border-white/50 sm:p-7">
          <div
            aria-hidden="true"
            className="dots-bg pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-30"
          />

          <div className="relative mb-10 flex items-start justify-between">
            <span className="relative grid h-16 w-16 place-items-center rounded-2xl border border-white/25 bg-black/50 transition-all duration-500 group-hover:-translate-y-2 group-hover:rotate-[-6deg] group-hover:border-white group-hover:shadow-[0_12px_40px_rgba(255,255,255,0.25)]">
              <ContactIcon id={contact.id} size={28} />
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-2xl border border-white/60 opacity-0 group-hover:opacity-100"
                style={{ animation: "pulse-ring 1.8s ease-out infinite" }}
              />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-ash">0{index + 1}</span>
          </div>

          <h3 className="relative font-mono text-xs uppercase tracking-[0.3em] text-ash-2">{contact.label}</h3>
          <p className="relative mt-2 break-all font-display text-[clamp(1.25rem,2.2vw,1.65rem)] font-semibold tracking-tight text-snow">
            {contact.handle}
          </p>
          {contact.url ? (
            <p className="relative mt-1 break-all font-mono text-xs text-ash">{contact.url.replace("https://", "")}</p>
          ) : (
            <p className="relative mt-1 font-mono text-xs text-ash">{t.contacts.discordNote}</p>
          )}

          <div className="relative mt-8 flex flex-wrap items-center gap-2 pt-2 sm:mt-auto sm:pt-8">
            {contact.url && (
              <a
                href={contact.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={fmt(t.contacts.openLabel, { label: contact.label })}
                className="btn-sheen inline-flex min-h-11 items-center gap-2 rounded-full bg-snow px-4 text-sm font-semibold text-ink shadow-[0_0_30px_rgba(255,255,255,0.25)] transition hover:shadow-[0_0_50px_rgba(255,255,255,0.5)]"
              >
                {t.contacts.open}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={() => copy("handle")}
              aria-label={fmt(t.contacts.copyLabel, { handle: contact.handle })}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition ${
                copied === "handle"
                  ? "border-white bg-white/15 text-snow"
                  : contact.url
                    ? "border-white/20 text-snow hover:border-white/70 hover:bg-white/10"
                    : "bg-snow text-ink shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:shadow-[0_0_50px_rgba(255,255,255,0.5)]"
              }`}
            >
              {copied === "handle" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              {t.contacts.copy}
            </button>
            {contact.url && (
              <button
                type="button"
                onClick={() => copy("link")}
                aria-label={fmt(t.contacts.copyLinkLabel, { label: contact.label })}
                title={t.contacts.copyLink}
                className={smallBtn}
              >
                {copied === "link" ? <Check size={16} aria-hidden="true" /> : <Layers size={16} aria-hidden="true" />}
              </button>
            )}
          </div>
        </article>
      </TiltCard>
    </Reveal>
  );
}

export function Contacts() {
  const { t } = useI18n();
  const { notify } = useToast();

  const copyAll = async () => {
    const text = CONTACTS.map((c) => `${c.label}: ${c.handle}${c.url ? ` — ${c.url}` : ""}`).join("\n");
    const ok = await copyText(text);
    notify(ok ? t.contacts.copiedAll : t.contacts.copyFailed, ok ? "success" : "error");
  };

  return (
    <section id="contacts" aria-labelledby="contacts-title" className="relative z-10 px-5 pb-24 pt-24 sm:px-8 sm:pb-32 sm:pt-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="contacts-title"
          index={t.contacts.index}
          eyebrow={t.contacts.eyebrow}
          title={t.contacts.title}
          intro={t.contacts.intro}
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {CONTACTS.map((c, i) => (
            <ContactCard key={c.id} contact={c} index={i} />
          ))}
        </div>

        <Reveal className="mt-10 flex flex-col items-center gap-6 text-center">
          <Magnetic>
            <button
              type="button"
              onClick={copyAll}
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-white/25 bg-white/[0.04] px-6 text-sm font-semibold text-snow transition hover:border-white/70 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(255,255,255,0.15)]"
            >
              <Copy size={16} aria-hidden="true" />
              {t.contacts.copyAll}
            </button>
          </Magnetic>
          <p className="font-mono text-sm text-ash-2 sm:text-base">
            <span className="text-ash">// </span>
            {SITE.motto}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
