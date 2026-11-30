import { MotionConfig } from "motion/react";
import { Backdrop } from "@/components/Backdrop";
import { Cursor } from "@/components/Cursor";
import { Navbar } from "@/components/Navbar";
import { ScrollRail } from "@/components/ScrollRail";
import { SectionDivider } from "@/components/SectionDivider";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Technologies } from "@/sections/Technologies";
import { CodeShowcase } from "@/sections/CodeShowcase";
import { Mindset } from "@/sections/Mindset";
import { Manifesto } from "@/sections/Manifesto";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";

export default function App() {
  return (
    // "user" → transform/layout animations are disabled for people who prefer reduced motion
    <MotionConfig reducedMotion="user">
      <Backdrop />
      <div className="grain" aria-hidden />
      <Cursor />
      <ScrollRail />
      <Navbar />

      <main>
        <Hero />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Technologies />
        <SectionDivider />
        <CodeShowcase />
        <SectionDivider />
        <Mindset />
        <Manifesto />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  );
}
