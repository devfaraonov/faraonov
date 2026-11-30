import type { ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlowCard } from "@/components/ui/GlowCard";
import { CONTACTS } from "@/config/profile";
import { useCopy } from "@/hooks/useCopy";
import { cn } from "@/utils/cn";

const EASE = [0.22, 1, 0.36, 1] as const;

type ContactItem = (typeof CONTACTS)[number];

const ICONS: Record<ContactItem["id"], ReactNode> = {
  github: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  ),
  telegram: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M14.54 21.69a.5.5 0 0 0 .94-.03l6.5-19a.5.5 0 0 0-.64-.63l-19 6.5a.5.5 0 0 0-.02.94l7.93 3.18a2 2 0 0 1 1.11 1.1z" />
      <path d="m21.85 2.15-10.94 10.94" />
    </svg>
  ),
  discord: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="4" />
      <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
    </svg>
  ),
};

function CopyIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h10" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <motion.path
        d="M5 12.5 10 17.5 19 7"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      />
    </svg>
  );
}

/** Compact copy control with morphing icon, label swap and a ripple. */
function CopyButton({ value, name }: { value: string; name: string }) {
  const { copied, copy } = useCopy(value);
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${name} username ${value}`}
      className={cn(
        "relative z-10 inline-flex items-center gap-2 overflow-hidden rounded-full border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-300 active:scale-95",
        copied
          ? "border-white bg-white text-black"
          : "border-white/15 text-white/75 hover:border-white/50 hover:text-white",
      )}
    >
      <AnimatePresence>
        {copied && (
          <motion.span
            key="ripple"
            aria-hidden
            className="absolute inset-0 rounded-full bg-black/10"
            initial={{ scale: 0, opacity: 0.6 }}
            animate={{ scale: 3, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
          />
        )}
      </AnimatePresence>
      <span className="relative flex h-4 w-4 items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? "check" : "copy"}
            initial={{ opacity: 0, scale: 0.5, rotate: -30 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.5, rotate: 30 }}
            transition={{ duration: 0.2 }}
            className="absolute"
          >
            {copied ? <CheckIcon /> : <CopyIcon />}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="relative">{copied ? "Copied" : "Copy"}</span>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? `${value} copied to clipboard` : ""}
      </span>
    </button>
  );
}

function ContactCard({ item, index }: { item: ContactItem; index: number }) {
  const { copied, copy } = useCopy(item.username, 2600);
  const isLink = item.url !== null;

  return (
    <motion.li
      className="list-none"
      initial={{ opacity: 0, y: 60, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1, delay: index * 0.14, ease: EASE }}
    >
      <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 280, damping: 22 }} className="h-full">
        <GlowCard className="group flex h-full min-h-[15rem] flex-col justify-between rounded-3xl p-6 sm:p-7">
          <div className="flex items-start justify-between">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04] text-white transition-all duration-500 group-hover:scale-105 group-hover:border-white/40 group-hover:shadow-[0_0_30px_-4px_rgba(255,255,255,0.4)]">
              {ICONS[item.id]}
            </span>
            {isLink ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-white/35 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            ) : (
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">No public link</span>
            )}
          </div>

          <div className="mt-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-mute">{item.name}</p>
            <p className="mt-2 break-all font-display text-2xl font-bold tracking-tight sm:text-3xl">
              {item.username}
            </p>

            <div className="mt-5 flex items-center justify-between gap-3">
              {isLink ? (
                <>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.name}: ${item.username} (opens in a new tab)`}
                    className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/70 transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-white"
                  >
                    {item.hint}
                  </a>
                  <CopyButton value={item.username} name={item.name} />
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={copy}
                    aria-label={`Copy Discord username ${item.username}`}
                    className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/70 transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-white"
                  >
                    {item.hint}
                  </button>
                  <span aria-hidden className="text-white/40 transition-colors group-hover:text-white">
                    <CopyIcon />
                  </span>
                </>
              )}
            </div>
          </div>

          {/* full-card confirmation for Discord */}
          {!isLink && (
            <AnimatePresence>
              {copied && (
                <motion.div
                  key="confirm"
                  role="status"
                  aria-live="polite"
                  className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-white text-black"
                  initial={{ clipPath: "circle(0% at 88% 88%)" }}
                  animate={{ clipPath: "circle(150% at 88% 88%)" }}
                  exit={{ clipPath: "circle(0% at 88% 88%)" }}
                  transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                >
                  <svg viewBox="0 0 24 24" className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <motion.circle cx="12" cy="12" r="10" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.15 }} />
                    <motion.path d="M7.5 12.5 11 16l5.5-7" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.5 }} />
                  </svg>
                  <p className="font-display text-xl font-bold">Copied</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-black/60">{item.username}</p>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </GlowCard>
      </motion.div>
    </motion.li>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative px-5 pb-28 pt-12 sm:px-8 sm:pb-40 sm:pt-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="05"
          eyebrow="Contact"
          title="Let's Connect."
          subtitle="Have an idea, want to talk about technology or just say hello? Feel free to reach out."
          id="contact-title"
        />
        <ul className="mt-14 grid gap-4 sm:gap-5 md:grid-cols-3 lg:mt-20">
          {CONTACTS.map((c, i) => (
            <ContactCard key={c.id} item={c} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
