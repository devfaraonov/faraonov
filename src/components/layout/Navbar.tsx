import { AnimatePresence, motion } from "framer-motion";
import { Menu, Wind, X, Zap } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LogoMark } from "@/components/ui/LogoMark";
import { useMotionPrefs } from "@/context/MotionProvider";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useI18n } from "@/i18n/I18nProvider";
import type { Lang } from "@/i18n/translations";
import { scrollToSection } from "@/lib/scroll";

/** Порядок разделов на странице. id совпадает с id секций. */
export const SECTION_IDS = ["top", "about", "languages", "path", "posters", "contacts"] as const;
type SectionId = (typeof SECTION_IDS)[number];

const NAV_KEYS: Record<SectionId, "home" | "about" | "languages" | "path" | "posters" | "contacts"> = {
  top: "home",
  about: "about",
  languages: "languages",
  path: "path",
  posters: "posters",
  contacts: "contacts",
};

function LangSwitch({ idPrefix }: { idPrefix: string }) {
  const { lang, setLang, t } = useI18n();
  const options: Lang[] = ["ru", "en"];
  return (
    <div
      role="group"
      aria-label={t.nav.langSwitch}
      className="relative flex rounded-full border border-white/12 bg-white/[0.04] p-0.5"
    >
      {options.map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={active}
            lang={code}
            className={`relative z-10 min-h-9 min-w-11 rounded-full px-3 font-mono text-xs font-semibold uppercase tracking-widest transition-colors ${
              active ? "text-ink" : "text-ash-2 hover:text-snow"
            }`}
          >
            {active && (
              <motion.span
                layoutId={`${idPrefix}-lang-pill`}
                className="absolute inset-0 -z-10 rounded-full bg-snow shadow-[0_0_18px_rgba(255,255,255,0.5)]"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              />
            )}
            {code}
          </button>
        );
      })}
    </div>
  );
}

function CalmToggle({ withLabel = false }: { withLabel?: boolean }) {
  const { calm, toggleCalm } = useMotionPrefs();
  const { t } = useI18n();
  const label = calm ? t.nav.calmOff : t.nav.calmOn;
  return (
    <button
      type="button"
      onClick={toggleCalm}
      aria-pressed={calm}
      aria-label={label}
      title={label}
      className={`flex min-h-10 items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] text-ash-2 transition hover:border-white/40 hover:text-snow ${
        withLabel ? "px-4" : "w-10 justify-center"
      } ${calm ? "text-snow" : ""}`}
    >
      {calm ? <Zap size={16} aria-hidden="true" /> : <Wind size={16} aria-hidden="true" />}
      {withLabel && (
        <span className="text-sm">{calm ? t.nav.calmLabelOn : t.nav.calmLabelOff}</span>
      )}
    </button>
  );
}

export function Navbar() {
  const { t } = useI18n();
  const { calm } = useMotionPrefs();
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const ids = useMemo(() => SECTION_IDS, []);

  const go = useCallback(
    (id: SectionId) => (e: React.MouseEvent) => {
      e.preventDefault();
      setOpen(false);
      scrollToSection(id, calm);
    },
    [calm]
  );

  // Меню: Escape закрывает, прокрутка фона блокируется, фокус уходит на первую ссылку
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    firstLinkRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Закрываем меню при переходе на десктопную ширину
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const handler = () => mq.matches && setOpen(false);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-5">
      <nav
        aria-label={t.a11y.sections}
        className="glass mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full py-2 pl-4 pr-2 shadow-[0_8px_40px_rgba(0,0,0,0.5)]"
      >
        <a
          href="#top"
          onClick={go("top")}
          aria-label={t.a11y.logo}
          className="group/logo flex items-center gap-2.5 rounded-full"
        >
          <LogoMark />
          <span className="font-display text-sm font-semibold tracking-tight text-snow">faraonov</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {ids.map((id) => {
            const isActive = active === id;
            return (
              <li key={id}>
                <a
                  href={id === "top" ? "#top" : `#${id}`}
                  onClick={go(id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative block rounded-full px-4 py-2 text-sm transition-colors ${
                    isActive ? "text-snow" : "text-ash-2 hover:text-snow"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 -z-10 rounded-full border border-white/20 bg-white/[0.08]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {t.nav[NAV_KEYS[id]]}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <CalmToggle />
          </div>
          <LangSwitch idPrefix="bar" />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/[0.04] text-snow transition hover:border-white/40 lg:hidden"
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-label={t.nav.menuTitle}
            className="fixed inset-0 -z-10 flex flex-col bg-ink/95 px-6 pb-8 pt-28 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0, clipPath: "circle(0% at 92% 4%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 92% 4%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="flex flex-1 flex-col justify-center gap-1 overflow-y-auto">
              {ids.map((id, i) => (
                <motion.li
                  key={id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.5 }}
                >
                  <a
                    ref={i === 0 ? firstLinkRef : undefined}
                    href={id === "top" ? "#top" : `#${id}`}
                    onClick={go(id)}
                    aria-current={active === id ? "location" : undefined}
                    className={`flex min-h-14 items-baseline gap-4 border-b border-white/10 py-3 font-display text-[clamp(1.5rem,7vw,2.25rem)] font-semibold ${
                      active === id ? "text-snow" : "text-ash-2"
                    }`}
                  >
                    <span className="font-mono text-xs text-ash">0{i}</span>
                    {t.nav[NAV_KEYS[id]]}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <CalmToggle withLabel />
              <LangSwitch idPrefix="menu" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
