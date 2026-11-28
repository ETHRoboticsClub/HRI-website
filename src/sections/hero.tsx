import { motion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Container } from "@/components/section";
import { BlurFade } from "@/components/ui/blur-fade";
import { buttonVariants } from "@/components/ui/button";
import { NumberTicker } from "@/components/ui/number-ticker";
import { Spotlight } from "@/components/ui/spotlight";
import { site, stats } from "@/content/site";
import { cn } from "@/lib/utils";

const headline = ["A", "prosthetic", "hand", "within", "reach"];

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="pt-2">
      <Container>
        <div className="relative isolate grid min-h-[min(820px,calc(100svh-6rem))] overflow-hidden rounded-card bg-ink text-white lg:grid-cols-[1fr_1.1fr]">
          <Spotlight />
          {/* Fine grid that fades out from the top left. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#ffffff0d_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0d_1px,transparent_1px)] bg-size-[64px_64px] mask-[radial-gradient(ellipse_80%_70%_at_0%_0%,#000_30%,transparent_100%)]"
          />

          <div className="relative z-10 flex flex-col justify-end p-6 pt-16 md:p-12 lg:pb-14">
            <BlurFade delay={0.05}>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/30 px-3 py-1 text-xs tracking-wider text-white/80 uppercase">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-white/60 motion-reduce:animate-none" />
                  <span className="relative inline-flex size-2 rounded-full bg-white" />
                </span>
                {site.status}
              </p>
            </BlurFade>

            <h1 id="hero-title" className="mt-6 text-5xl leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
              {headline.map((word, index) => (
                <motion.span
                  key={word}
                  className={cn("inline-block", index >= 3 && "text-white/50")}
                  initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ delay: 0.15 + index * 0.08, duration: 0.55, ease: "easeOut" }}
                >
                  {word}
                  {index < headline.length - 1 && " "}
                </motion.span>
              ))}
            </h1>

            <BlurFade delay={0.6}>
              <p className="mt-6 max-w-lg leading-relaxed text-white/70 md:text-lg">
                Students from ETH Zurich and the University of Zurich building a
                low-cost myoelectric hand for people with below-elbow limb loss.
                It moves with muscle signals and relays touch back through the
                forearm.
              </p>
            </BlurFade>

            <BlurFade delay={0.75} className="mt-8 flex flex-wrap gap-3">
              <a href="#system" className={buttonVariants({ variant: "light" })}>
                How it works <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
              </a>
              <a href="#team" className={buttonVariants({ variant: "light" })}>
                Meet the team <ArrowDown className="transition-transform group-hover:translate-y-0.5" />
              </a>
            </BlurFade>
          </div>

          <motion.figure
            initial={{ opacity: 0, scale: 0.94, filter: "blur(14px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ delay: 0.25, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative order-first -mb-10 mix-blend-lighten lg:order-none lg:mb-0 lg:self-center"
          >
            <img
              src="/assets/prosthetic-hand-concept.webp"
              alt="Concept rendering of the articulated prosthetic hand with its forearm cuff"
              width={1400}
              height={1050}
              fetchPriority="high"
              className="w-full mask-[radial-gradient(ellipse_62%_62%_at_55%_45%,#000_55%,transparent_100%)]"
            />
          </motion.figure>
        </div>

        {/* Stats in the bento style of the club's "400+ members" card. */}
        <BlurFade delay={0.9} className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
          {stats.map(({ value, label }, index) => (
            <div
              key={label}
              className={cn("rounded-card p-6 md:p-8", index === 0 ? "bg-ink text-white" : "bg-panel")}
            >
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
