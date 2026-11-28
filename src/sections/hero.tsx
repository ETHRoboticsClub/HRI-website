import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { lazy, Suspense } from "react";
import { Container } from "@/components/section";
import { BlurFade } from "@/components/ui/blur-fade";
import { buttonVariants } from "@/components/ui/button";
import { NumberTicker } from "@/components/ui/number-ticker";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";
import { site, stats } from "@/content/site";
import { cn } from "@/lib/utils";

// The particle engine is sizeable, so it loads after the first paint.
const SparklesCore = lazy(() => import("@/components/ui/sparkles").then((m) => ({ default: m.SparklesCore })));

/** Glowing horizon with rising sparkles, after Aceternity's Sparkles demo. */
function SparkleHorizon() {
  const reduceMotion = useReducedMotion();
  return (
    <div aria-hidden="true" className="relative mt-3 h-20 w-full md:mt-4 md:h-24 lg:[@media(max-height:800px)]:h-16 [@media(max-height:700px)]:h-12">
      <div className="absolute inset-x-[10%] top-0 h-0.5 w-4/5 bg-linear-to-r from-transparent via-sky-300 to-transparent blur-sm" />
      <div className="absolute inset-x-[10%] top-0 h-px w-4/5 bg-linear-to-r from-transparent via-sky-200 to-transparent" />
      <div className="absolute inset-x-[35%] top-0 h-1.5 w-[30%] bg-linear-to-r from-transparent via-white to-transparent blur-sm" />
      <div className="absolute inset-x-[35%] top-0 h-px w-[30%] bg-linear-to-r from-transparent via-white to-transparent" />
      {!reduceMotion && (
        <Suspense>
          <SparklesCore
            background="transparent"
            minSize={0.4}
            maxSize={1.2}
            particleDensity={900}
            particleColor="#FFFFFF"
            className="size-full"
          />
        </Suspense>
      )}
      {/* Fade the field out away from the horizon. */}
      <div className="absolute inset-0 bg-ink mask-[radial-gradient(50%_100%_at_top,transparent_20%,white)]" />
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="pt-2">
      <Container>
        <div className="relative isolate grid min-h-[calc(100svh-6rem)] grid-rows-[auto_1fr] overflow-hidden rounded-card bg-ink text-white lg:h-[calc(100svh-6rem)] lg:min-h-[620px] lg:grid-cols-[1fr_1fr] lg:grid-rows-1">
          {/* Fine grid that fades out from the top left. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#ffffff0d_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0d_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_80%_70%_at_0%_0%,#000_30%,transparent_100%)]"
          />

          <div className="relative z-10 flex flex-col p-6 pt-4 md:p-12 lg:pt-10">
            <BlurFade delay={0.05}>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/30 px-3 py-1 text-xs tracking-wider text-white/80 uppercase">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-white/60 motion-reduce:animate-none" />
                  <span className="relative inline-flex size-2 rounded-full bg-white" />
                </span>
                {site.status}
              </p>
            </BlurFade>

            {/* Wordmark: outline draws itself in; a highlight follows the cursor. */}
            <div className="mt-5 w-fit max-w-full md:mt-6">
              <TextHoverEffect text="HRI" className="h-[clamp(4.5rem,13svh,7.5rem)] w-auto max-w-full lg:h-[clamp(6rem,calc(36svh-8rem),13rem)]" />
              <SparkleHorizon />
            </div>

            {/* Pinned to the bottom of the card, clear of the sparkles. */}
            <BlurFade delay={0.5} className="mt-6 md:mt-auto md:pt-6 lg:[@media(max-height:800px)]:pt-0 [@media(max-height:700px)]:mt-2">
              <h1 id="hero-title" className="text-3xl tracking-tight md:text-5xl lg:[@media(max-height:800px)]:text-4xl">
                Human–Robot Interface
              </h1>
              <p className="mt-1 text-lg text-white/50 md:mt-2 md:text-2xl">A prosthetic hand within reach.</p>
            </BlurFade>

            <BlurFade delay={0.65}>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/65 md:mt-5 md:text-lg [@media(max-height:700px)]:text-sm">
                A team of students from ETH Zurich and the University of Zurich
                building a low-cost myoelectric hand for people with below-elbow
                limb loss.
              </p>
            </BlurFade>

            <BlurFade delay={0.8} className="mt-6 flex flex-wrap gap-2 md:mt-8 md:gap-3">
              <a href="#partner" className={cn(buttonVariants({ variant: "white" }), "px-3.5 md:h-11 md:px-5")}>
                Partner with us <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
              </a>
              <a href="#technology" className={cn(buttonVariants({ variant: "light" }), "px-3.5 md:h-11 md:px-5")}>
                How it works <ArrowUpRight className="transition-transform group-hover:translate-x-0.5" />
              </a>
            </BlurFade>
          </div>

          <motion.figure
            initial={{ opacity: 0, scale: 0.94, filter: "blur(14px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ delay: 0.25, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative order-first -mb-6 h-40 mix-blend-lighten sm:h-56 lg:order-none lg:mb-0 lg:h-auto lg:self-center max-lg:[@media(max-height:700px)]:hidden"
          >
            <img
              src="/assets/prosthetic-hand-concept.webp"
              alt="Concept rendering of the articulated prosthetic hand with its forearm cuff"
              width={1400}
              height={1050}
              fetchPriority="high"
              className="mx-auto h-full w-auto mask-[radial-gradient(ellipse_62%_62%_at_55%_45%,#000_55%,transparent_100%)] lg:h-auto lg:w-full"
            />
          </motion.figure>
        </div>

        {/* Stats in the bento style of the club's "400+ members" card. */}
        <BlurFade delay={0.9} className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
          {stats.map(({ value, label }, index) => (
            <div key={label} className={cn("rounded-card p-6 md:p-8", index === 0 ? "bg-ink text-white" : "bg-panel")}>
              <NumberTicker
                value={value}
                className={cn("text-5xl font-light tracking-tight md:text-6xl", index === 0 ? "text-white" : "text-ink")}
              />
              <p className={cn("mt-2 text-sm", index === 0 ? "text-white/60" : "text-muted")}>{label}</p>
            </div>
          ))}
        </BlurFade>
      </Container>
    </section>
  );
}
