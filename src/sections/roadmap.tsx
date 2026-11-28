import { Section, SectionHeading } from "@/components/section";
import { Timeline } from "@/components/ui/timeline";
import { milestones, type Milestone } from "@/content/site";
import { cn } from "@/lib/utils";

const badge: Record<Milestone["status"], string> = {
  Current: "border-ink bg-ink text-white",
  "In progress": "border-ink text-ink",
  Next: "border-ink/25 text-muted",
  Later: "border-ink/25 text-muted",
};

export function Roadmap() {
  return (
    <Section id="roadmap">
      <SectionHeading id="roadmap" number="03" label="Roadmap" title="Where We Are">
        Subsystems first, then a working prototype to test and improve.
      </SectionHeading>

      <Timeline
        data={milestones.map((milestone, index) => ({
          title: <p className="text-6xl font-light tracking-tight text-ink/25 md:text-7xl">0{index + 1}</p>,
          content: (
            <div className="rounded-card bg-panel p-6 md:p-10">
              <span
                className={cn(
                  "inline-flex rounded-full border px-3 py-0.5 text-[11px] font-medium tracking-wider uppercase",
                  badge[milestone.status],
                )}
              >
                {milestone.status}
              </span>
              <h3 className="mt-5 text-2xl tracking-tight md:text-3xl">{milestone.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{milestone.description}</p>
            </div>
          ),
        }))}
      />
    </Section>
  );
}
