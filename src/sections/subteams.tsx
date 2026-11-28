import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type KeyboardEvent } from "react";
import { Section, SectionHeading } from "@/components/section";
import { BorderBeam } from "@/components/ui/border-beam";
import { subteams, type Subteam } from "@/content/site";
import { cn } from "@/lib/utils";

export function Subteams() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const team = subteams[selected];

  // Arrow-key navigation, following the WAI-ARIA tabs pattern.
  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const last = subteams.length - 1;
    const next = (
      {
        ArrowRight: index === last ? 0 : index + 1,
        ArrowLeft: index === 0 ? last : index - 1,
        Home: 0,
        End: last,
      } as Record<string, number>
    )[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  };

  return (
    <Section id="subteams">
      <SectionHeading id="subteams" number="02" label="The build" title="Four Subteams, One Hand">
        Each subteam owns one part of the loop, from the electrodes to the
        fingertips.
      </SectionHeading>

      <div role="tablist" aria-label="Subteams" className="flex flex-wrap gap-2">
        {subteams.map((t, index) => (
          <button
            key={t.id}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={selected === index}
            aria-controls={`panel-${t.id}`}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={cn(
              "relative rounded-full border px-4 py-2 text-xs font-medium tracking-wider uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
              selected === index ? "border-transparent text-white" : "border-ink/25 text-ink/60 hover:text-ink",
            )}
          >
            {selected === index && (
              <motion.span
                layoutId="subteam-tab"
                className="absolute inset-0 rounded-full bg-ink"
                transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
              />
            )}
            <span className="relative">{t.name}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={team.id}
          role="tabpanel"
          id={`panel-${team.id}`}
          aria-labelledby={`tab-${team.id}`}
          tabIndex={0}
          initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="mt-4 grid gap-3 lg:grid-cols-[1fr_1.4fr]"
        >
          <TeamDetails team={team} />
          <Gallery team={team} />
        </motion.div>
      </AnimatePresence>
    </Section>
  );
}

function TeamDetails({ team }: { team: Subteam }) {
  return (
    <div className="flex flex-col rounded-card bg-panel p-6 md:p-10">
      <h3 className="text-3xl leading-tight tracking-tight md:text-4xl">{team.title}</h3>
      <p className="mt-4 leading-relaxed text-muted">{team.description}</p>

      <ul className="mt-6 flex flex-wrap gap-2">
        {team.focus.map((item) => (
          <li key={item} className="rounded-full border border-ink/20 px-3 py-1 text-sm">
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex items-center gap-3 pt-10">
        <div className="flex -space-x-2">
          {team.leads.map((lead) => (
            <img
              key={lead.name}
              src={lead.portrait}
              alt=""
              className="size-10 rounded-full object-cover ring-2 ring-panel"
            />
          ))}
        </div>
        <p className="text-sm text-muted">
          Led by {team.leads.map((lead) => lead.name.split(" ")[0]).join(" & ")} ·{" "}
          {team.leads.length + team.members.length} people
        </p>
      </div>
    </div>
  );
}

function Gallery({ team }: { team: Subteam }) {
  const [index, setIndex] = useState(0);
  const image = team.images[index];

  return (
    <figure className="relative min-w-0 overflow-hidden rounded-card bg-ink">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.img
          key={image.src}
          src={image.src}
          alt={image.alt}
          loading="lazy"
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="aspect-16/10 w-full object-contain"
        />
      </AnimatePresence>
      <figcaption className="flex items-center justify-between gap-4 border-t border-white/10 px-5 py-4 text-sm text-white/70">
        {image.caption}
        {team.images.length > 1 && (
          <span className="flex gap-2">
            {team.images.map((thumb, i) => (
              <button
                key={thumb.src}
                type="button"
                aria-label={`Show ${thumb.caption}`}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className={cn(
                  "size-10 overflow-hidden rounded-lg border transition-all",
                  i === index ? "border-white" : "border-white/15 opacity-50 hover:opacity-100",
                )}
              >
                <img src={thumb.src} alt="" className="size-full object-cover" />
              </button>
            ))}
          </span>
        )}
      </figcaption>
      <BorderBeam size={140} duration={8} colorFrom="#ffffff" colorTo="#6b6b6b" />
    </figure>
  );
}
