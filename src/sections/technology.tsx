import { lazy, Suspense } from "react";
import { Section, SectionHeading } from "@/components/section";
import { BlurFade } from "@/components/ui/blur-fade";

// React Flow is only needed here, so it loads with this section, not the first paint.
const LoopDiagram = lazy(() => import("@/components/loop-diagram"));

export function Technology() {
  return (
    <Section id="technology">
      <SectionHeading id="technology" number="01" label="Technology" title="From Muscle Signal to Touch">
        A closed loop: the forearm band reads intent, the hand acts on it, and
        the feedback band reports contact back to the skin.
      </SectionHeading>

      <BlurFade inView offset={0}>
        {/* The diagram is the card: React Flow fills it edge to edge. */}
        <div className="relative h-[1220px] overflow-hidden rounded-card bg-ink text-white lg:h-[540px]">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(#ffffff1c_1px,transparent_1px)] bg-size-[22px_22px] mask-[radial-gradient(ellipse_80%_80%_at_50%_50%,#000_40%,transparent_100%)]"
          />
          <Suspense>
            <LoopDiagram />
          </Suspense>
        </div>
      </BlurFade>
    </Section>
  );
}
