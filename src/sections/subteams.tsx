import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { Section, SectionHeading } from "@/components/section";
import { BorderBeam } from "@/components/ui/border-beam";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { subteams, type Subteam } from "@/content/site";
import { cn } from "@/lib/utils";

/** How long each subteam stays on screen before the next one is shown. */
const AUTOPLAY_MS = 6000;

/**
 * Cycles through the subteams so visitors see all of them, not just the first.
 * Pauses while the pointer or keyboard focus is inside, and stops for good
 * once the visitor picks a tab.
 */
function useAutoplay(count: number) {
  const region = useRef<HTMLDivElement>(null);
  const inView = useInView(region, { margin: "-20% 0px" });
  const reduceMotion = useReducedMotion();
  const [selected, setSelected] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [paused, setPaused] = useState(false);
  const progress = useMotionValue(0);

  const playing = useRef(false);
  playing.current = !stopped && !paused && inView && !reduceMotion;

  useAnimationFrame((_, delta) => {
    if (!playing.current) return;
    const next = progress.get() + delta / AUTOPLAY_MS;
    if (next < 1) return progress.set(next);
    progress.set(0);
    setSelected((index) => (index + 1) % count);
  });

  const choose = (index: number) => {
    setStopped(true);
    progress.set(0);
    setSelected(index);
  };

  const pauseHandlers = {
    onPointerEnter: (event: PointerEvent) => event.pointerType === "mouse" && setPaused(true),
    onPointerLeave: (event: PointerEvent) => event.pointerType === "mouse" && setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: (event: React.FocusEvent) =>
      !event.currentTarget.contains(event.relatedTarget) && setPaused(false),
  };

  return { region, selected, choose, progress, showProgress: !stopped && !reduceMotion, pauseHandlers };
}

export function Subteams() {
  const { region, selected, choose, progress, showProgress, pauseHandlers } = useAutoplay(subteams.length);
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
    choose(next);
    tabs.current[next]?.focus();
  };

  return (
    <Section id="subteams">
      <SectionHeading id="subteams" number="02" label="Subteams" title="Four Subteams, One Hand">
        Each subteam owns one part of the loop, from the electrodes to the
        fingertips.
      </SectionHeading>

      <div ref={region} {...pauseHandlers}>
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
              onClick={() => choose(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cn(
                "relative rounded-full border px-4 py-2 text-xs font-medium tracking-wider uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                selected === index ? "border-transparent text-white" : "border-ink/25 text-ink/60 hover:text-ink",
              )}
            >
              {selected === index && (
                <motion.span
                  layoutId="subteam-tab"
                  className="absolute inset-0 overflow-hidden rounded-full bg-ink"
                  transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                >
                  {/* Time left before the next subteam is shown. */}
                  {showProgress && (
                    <motion.span
                      style={{ scaleX: progress }}
                      className="absolute inset-0 origin-left bg-white/20"
                    />
                  )}
                </motion.span>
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
      </div>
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

/** Rolling photo gallery: each photo fills the card, with previous and next buttons. */
function Gallery({ team }: { team: Subteam }) {
  const [api, setApi] = useState<CarouselApi>();
  const [index, setIndex] = useState(0);
  const multiple = team.images.length > 1;

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setIndex(api.selectedScrollSnap());
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <Carousel
      setApi={setApi}
      opts={{ loop: true }}
      aria-label={`${team.name} photos`}
      className="relative isolate aspect-4/3 overflow-hidden rounded-card bg-ink lg:aspect-auto lg:min-h-[28rem]"
    >
      <CarouselContent className="ml-0 h-full">
        {team.images.map((image, i) => (
          <CarouselItem
            key={image.src}
            aria-label={`${i + 1} of ${team.images.length}`}
            className="relative h-full pl-0"
          >
            <img src={image.src} alt={image.alt} loading="lazy" className="absolute inset-0 size-full object-cover" />
          </CarouselItem>
        ))}
      </CarouselContent>

      {/* Caption and controls over a gradient at the bottom of the photo. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-linear-to-t from-black/75 via-black/30 to-transparent p-5 pt-16 text-white md:p-6 md:pt-20">
        <div aria-live="polite">
          <p className="font-medium">{team.images[index].caption}</p>
          {multiple && (
            <div className="mt-2 flex items-center gap-1.5" aria-hidden="true">
              {team.images.map((image, i) => (
                <span
                  key={image.src}
                  className={cn(
                    "h-1 rounded-full bg-white transition-all duration-300",
                    i === index ? "w-6" : "w-1.5 opacity-40",
                  )}
                />
              ))}
            </div>
          )}
        </div>
        {multiple && (
          <div className="pointer-events-auto flex gap-2">
            <CarouselPrevious />
            <CarouselNext />
          </div>
        )}
      </div>

      <BorderBeam size={140} duration={8} colorFrom="#ffffff" colorTo="#6b6b6b" />
    </Carousel>
  );
}
