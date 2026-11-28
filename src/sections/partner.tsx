import { ArrowUpRight, Boxes, GraduationCap, HandCoins, type LucideIcon } from "lucide-react";
import { lazy, Suspense } from "react";
import { useReducedMotion } from "motion/react";
import { Container } from "@/components/section";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { buttonVariants } from "@/components/ui/button";
import { MagicCard } from "@/components/ui/magic-card";
import { site, supportAreas } from "@/content/site";

const SparklesCore = lazy(() => import("@/components/ui/sparkles").then((m) => ({ default: m.SparklesCore })));

// Matches the order of `supportAreas`.
const icons: LucideIcon[] = [Boxes, GraduationCap, HandCoins];

export function Partner() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="partner" aria-labelledby="partner-title" className="pb-20 md:pb-32">
      <Container>
        <BlurFade inView>
          <div className="relative isolate overflow-hidden rounded-card bg-ink text-white">
            {/* Sparkle field and a light rising from the bottom edge. */}
            {!reduceMotion && (
              <Suspense>
                <SparklesCore
                  background="transparent"
                  minSize={0.4}
                  maxSize={1}
                  particleDensity={60}
                  particleColor="#FFFFFF"
                  className="absolute inset-0 -z-10 opacity-60"
                />
              </Suspense>
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_50%_120%,rgba(125,211,252,.22),transparent_70%)]"
            />
            <div aria-hidden="true" className="absolute inset-x-[15%] bottom-0 h-px bg-linear-to-r from-transparent via-sky-200/70 to-transparent" />

            <div className="grid gap-12 p-6 py-14 md:p-14 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:py-20">
              <div>
                <p className="mb-5 flex items-center gap-3 text-xs font-medium tracking-wider text-white/60 uppercase">
                  <span className="rounded-full border border-white/30 px-2.5 py-0.5 text-white">05</span>
                  Partner
                </p>
                <h2 id="partner-title" className="text-5xl leading-[1] tracking-tight md:text-7xl">
                  Partner With Us
                </h2>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-white/60">
                  We're looking for organisations and people who can support the
                  prototype with parts, expertise or funding.
                </p>
                <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <a
                    href={site.contactUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ variant: "white", size: "lg" })}
                  >
                    Get in touch
                    <ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                  <a
                    href={site.clubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/60 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                  >
                    {site.club}
                  </a>
                </div>
              </div>

              <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {supportAreas.map((area, index) => {
                  const Icon = icons[index];
                  return (
                    <li key={area} className="rounded-2xl">
                      <MagicCard
                        gradientSize={220}
                        gradientColor="#ffffff14"
                        gradientFrom="#ffffff"
                        gradientTo="#7dd3fc"
                        className="rounded-2xl [--color-background:#262626] [--color-border:#ffffff1f]"
                      >
                        <div className="flex items-center gap-4 p-5 lg:p-6">
                          <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/5">
                            <Icon className="size-5" strokeWidth={1.5} />
                          </span>
                          <span className="text-lg leading-snug">{area}</span>
                          <span className="ml-auto text-sm text-white/30">0{index + 1}</span>
                        </div>
                      </MagicCard>
                    </li>
                  );
                })}
              </ul>
            </div>
            <BorderBeam size={240} duration={10} colorFrom="#ffffff" colorTo="#7dd3fc" />
          </div>
        </BlurFade>
      </Container>
    </section>
  );
}
