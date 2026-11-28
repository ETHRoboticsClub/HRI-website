import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/section";
import { BlurFade } from "@/components/ui/blur-fade";
import { BorderBeam } from "@/components/ui/border-beam";
import { buttonVariants } from "@/components/ui/button";
import { site, supportAreas } from "@/content/site";

export function Support() {
  return (
    <section id="support" aria-labelledby="support-title" className="pb-20 md:pb-32">
      <Container>
        <BlurFade inView>
          <div className="relative isolate grid gap-10 overflow-hidden rounded-card bg-ink p-6 text-white md:grid-cols-[1.2fr_1fr] md:p-14">
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_80%_at_100%_100%,rgba(255,255,255,.1),transparent)]"
            />
            <div>
              <p className="mb-5 flex items-center gap-3 text-xs font-medium tracking-wider text-white/60 uppercase">
                <span className="rounded-full border border-white/30 px-2.5 py-0.5 text-white">05</span>
                Support
              </p>
              <h2 id="support-title" className="text-4xl leading-[1.05] tracking-tight md:text-6xl">
                Help Us Build the Prototype
              </h2>
              <a
                href={site.clubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ variant: "light", size: "lg", className: "mt-10" })}
              >
                Contact {site.club}
                <ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
            <div className="self-end">
              <p className="text-white/60">We're looking for partners who can help with:</p>
              <ul className="mt-4">
                {supportAreas.map((area, index) => (
                  <li key={area} className="flex items-baseline gap-4 border-t border-white/15 py-4 text-lg">
                    <span className="text-sm text-white/40">0{index + 1}</span>
                    {area}
                  </li>
                ))}
              </ul>
            </div>
            <BorderBeam size={220} duration={10} colorFrom="#ffffff" colorTo="#4a4a4a" />
          </div>
        </BlurFade>
      </Container>
    </section>
  );
}
