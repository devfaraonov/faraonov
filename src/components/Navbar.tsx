import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { NAV_LINKS } from "@/config/profile";
import { scrollToId, useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/utils/cn";

const IDS = ["top", ...NAV_LINKS.map((l) => l.id)];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    // let the menu release the scroll lock first
    window.setTimeout(() => scrollToId(id), open ? 60 : 0);
  };

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-[70] transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled || open
            ? "border-b border-white/10 bg-black/55 backdrop-blur-xl"
            : "border-b border-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a
            href="#top"
            onClick={go("top")}
            className="group relative z-[75] flex items-center gap-2 font-display text-lg font-bold tracking-tight"
            aria-label="faraonov — back to top"
          >
            <span className="relative flex h-2 w-2">
              <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-white" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
            </span>
            <span className="transition-[letter-spacing,opacity] duration-500 group-hover:tracking-[0.04em]">
              faraonov
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
            {NAV_LINKS.map((l, i) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={go(l.id)}
                className={cn(
                  "group relative overflow-hidden py-1 font-mono text-[11px] uppercase tracking-[0.25em] transition-colors duration-300",
                  active === l.id ? "text-white" : "text-mute hover:text-white",
                )}
              >
                <span className="mr-2 text-white/30">0{i + 1}</span>
                {l.label}
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-px w-full origin-left bg-white transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)]",
                    active === l.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative z-[75] flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition-colors active:scale-90 md:hidden"
          >
            <span className="relative block h-3 w-4">
              <motion.span
                className="absolute left-0 top-0 block h-px w-4 bg-white"
                animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
              />
              <motion.span
                className="absolute bottom-0 left-0 block h-px w-4 bg-white"
                animate={open ? { y: -5, rotate: -45 } : { y: 0, rotate: 0 }}
              />
            </span>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: "circle(0% at calc(100% - 38px) 32px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 38px) 32px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 38px) 32px)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[65] flex flex-col justify-between bg-[#050505] px-6 pb-10 pt-28 md:hidden"
          >
            <ul className="space-y-2">
              {NAV_LINKS.map((l, i) => (
                <li key={l.id} className="overflow-hidden">
                  <motion.a
                    href={`#${l.id}`}
                    onClick={go(l.id)}
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, delay: 0.25 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-baseline gap-4 py-2 font-display text-5xl font-bold tracking-tight active:text-mute"
                  >
                    <span className="font-mono text-xs font-normal text-mute">0{i + 1}</span>
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="font-mono text-xs leading-relaxed text-mute"
            >
              the path to the dream
              <br />
              isn't so difficult.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
