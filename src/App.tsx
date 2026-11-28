import { MotionConfig } from "motion/react";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { Footer } from "@/sections/footer";
import { Header } from "@/sections/header";
import { Hero } from "@/sections/hero";
import { Roadmap } from "@/sections/roadmap";
import { Team } from "@/sections/team";
import { Subteams } from "@/sections/subteams";
import { Partner } from "@/sections/partner";
import { Technology } from "@/sections/technology";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="fixed top-3 left-3 z-50 -translate-y-20 rounded-full bg-ink px-4 py-2 text-sm text-white focus:translate-y-0"
      >
        Skip to content
      </a>
      <ScrollProgress className="z-50 h-0.5 bg-none bg-ink" />
      <Header />
      <main id="main">
        <Hero />
        <Technology />
        <Subteams />
        <Roadmap />
        <Team />
        <Partner />
      </main>
      <Footer />
    </MotionConfig>
  );
}
