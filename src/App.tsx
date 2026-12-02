import { useEffect } from "react";
import { Background } from "@/components/layout/Background";
import { CursorEffects } from "@/components/layout/CursorEffects";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { About } from "@/components/sections/About";
import { Contacts } from "@/components/sections/Contacts";
import { Hero } from "@/components/sections/Hero";
import { Languages } from "@/components/sections/Languages";
import { Path } from "@/components/sections/Path";
import { Posters } from "@/components/sections/Posters";
import { ToastProvider } from "@/components/ui/Toast";
import { MotionProvider, useMotionPrefs } from "@/context/MotionProvider";
import { I18nProvider, useI18n } from "@/i18n/I18nProvider";
import { startPointerTracking } from "@/lib/pointer";

/** Один глобальный слушатель положения курсора; отключается в спокойном режиме. */
function usePointerTracking() {
  const { calm } = useMotionPrefs();
  useEffect(() => {
    if (calm) return;
    return startPointerTracking();
  }, [calm]);
}

function Shell() {
  const { t } = useI18n();
  usePointerTracking();

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-snow focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink"
      >
        {t.a11y.skip}
      </a>

      <Background />
      <ScrollProgress />
      <CursorEffects />
      <Navbar />

      <main id="main" className="relative z-10">
        <Hero />
        <About />
        <Languages />
        <Path />
        <Posters />
        <Contacts />
      </main>

      <Footer />
    </>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <MotionProvider>
        <ToastProvider>
          <Shell />
        </ToastProvider>
      </MotionProvider>
    </I18nProvider>
  );
}
