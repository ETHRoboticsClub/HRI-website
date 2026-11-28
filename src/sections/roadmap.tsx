import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Section, SectionHeading } from "@/components/section";
import { milestones, site, type Milestone } from "@/content/site";
import { cn } from "@/lib/utils";

/** Seconds the progress line takes to cross one milestone. */
const SEGMENT = 0.55;

const isActive = (milestone: Milestone) =>
  milestone.status === "Current" || milestone.status === "In progress";

// Work that has started comes first, so the line fills up to this point.
const reached = milestones.filter(isActive).length;
const nowLabel = site.status.split("·").pop()?.trim();

/** When the progress line reaches the middle of milestone `index`. */
const arrival = (index: number) =>
  index < reached ? index * SEGMENT + SEGMENT / 2 : reached * SEGMENT + 0.2 + (index - reached) * 0.15;

export function Roadmap() {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  return (
    <Section id="roadmap">
      <SectionHeading id="roadmap" number="03" label="Roadmap" title="Where We Are">
        Subsystems first, then a working prototype to test and improve.
      </SectionHeading>

      <ol ref={ref} className="grid lg:grid-cols-4">
        {milestones.map((milestone, index) => (
          <Step key={milestone.title} milestone={milestone} index={index} play={inView} />
        ))}
      </ol>
    </Section>
  );
}

function Step({ milestone, index, play }: { milestone: Milestone; index: number; play: boolean }) {
  const active = isActive(milestone);
  const current = milestone.status === "Current";
  const last = index === milestones.length - 1;
  // On phones the "Now" pill needs room above the first planned milestone.
  const hasNow = index === reached;
  const first = index === 0;

  return (
    <li className="group relative grid grid-cols-[2rem_1fr] gap-x-4 lg:grid-cols-1 lg:grid-rows-[3.5rem_1fr]">
      {/* Rail: vertical beside the card on phones, horizontal above it on wide screens. */}
      <div className="relative">
        {/* Planned path. */}
        <span
          className={cn(
            "absolute top-0 bottom-0 left-1/2 border-l border-dashed border-ink/30",
            "lg:top-1/2 lg:right-0 lg:bottom-auto lg:left-0 lg:border-t lg:border-l-0",
            first && "top-12 lg:left-1/2",
            last && cn("bottom-auto lg:right-1/2", hasNow ? "h-24" : "h-12"),
          )}
        />
        {/* Progress fill over the path, drawn segment by segment. */}
        {active && (
          <motion.span
            initial={false}
            animate={play ? { scaleX: 1, scaleY: 1 } : { scaleX: 0, scaleY: 0 }}
            transition={{ delay: index * SEGMENT, duration: SEGMENT, ease: "linear" }}
            className={cn(
              "absolute top-0 bottom-0 left-1/2 w-0.5 -translate-x-1/2 origin-top bg-ink",
              "lg:top-1/2 lg:right-0 lg:bottom-auto lg:left-0 lg:h-0.5 lg:w-auto lg:translate-x-0 lg:-translate-y-1/2 lg:origin-left",
              first && "top-12 lg:left-1/2",
            )}
          />
        )}

        {/* Milestone marker. */}
        <motion.span
          initial={false}
          animate={play ? { scale: 1, opacity: 1 } : { scale: 0.4, opacity: 0 }}
          transition={{ delay: arrival(index), type: "spring", bounce: 0.5, duration: 0.5 }}
          className={cn("absolute top-12 left-1/2 -translate-1/2 lg:top-1/2", hasNow && "top-24")}
        >
          {current && (
            <span className="absolute inset-0 animate-ping rounded-full bg-ink/40 motion-reduce:animate-none" />
          )}
          <span
            className={cn(
              "relative block size-4 rounded-full border-2 transition-transform duration-300 group-hover:scale-125",
              active ? "border-ink bg-ink ring-4 ring-canvas" : "border-ink/35 bg-canvas",
            )}
          />
        </motion.span>

        {/* "Now" marker where finished track meets planned track. */}
        {hasNow && (
          <motion.span
            initial={false}
            animate={play ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ delay: reached * SEGMENT, type: "spring", bounce: 0.4, duration: 0.5 }}
            className="absolute top-5 left-0 z-10 lg:top-1/2 lg:-translate-1/2"
          >
            <span className="flex items-center gap-1.5 rounded-full bg-ink py-1 pr-2.5 pl-2 text-[11px] font-medium tracking-wider whitespace-nowrap text-white uppercase">
              <span className="size-1.5 animate-pulse rounded-full bg-white motion-reduce:animate-none" />
              Now · {nowLabel}
            </span>
          </motion.span>
        )}
      </div>

      {/* Milestone card. */}
      <motion.article
        initial={false}
        animate={play ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 16, filter: "blur(6px)" }}
        transition={{ delay: arrival(index) + 0.05, duration: 0.5, ease: "easeOut" }}
        className={cn(
          hasNow && "mt-12 lg:mt-0",
          "mb-3 flex flex-col rounded-card p-6 transition-transform duration-300 group-hover:-translate-y-1 lg:mx-1.5 lg:mb-0 lg:p-8",
          active ? "bg-ink text-white" : "bg-panel",
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <span className={cn("text-5xl font-light tracking-tight", active ? "text-white/35" : "text-ink/25")}>
            0{index + 1}
          </span>
          <span
            className={cn(
              "mt-1 rounded-full border px-3 py-0.5 text-[11px] font-medium tracking-wider whitespace-nowrap uppercase",
              current
                ? "border-white bg-white text-ink"
                : active
                  ? "border-white/40 text-white"
                  : "border-ink/25 text-muted",
            )}
          >
            {milestone.status}
          </span>
        </div>
        <h3 className="pt-10 text-2xl leading-tight tracking-tight lg:pt-20">{milestone.title}</h3>
        <p className={cn("mt-3 leading-relaxed", active ? "text-white/60" : "text-muted")}>
          {milestone.description}
        </p>
      </motion.article>
    </li>
  );
}
