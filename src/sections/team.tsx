import { ArrowUpRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/section";
import { BlurFade } from "@/components/ui/blur-fade";
import { leads, site, subteams, teamSize } from "@/content/site";

export function Team() {
  return (
    <Section id="team">
      <SectionHeading id="team" number="04" label="Team" title={`${teamSize} Students, Founded September 2026`}>
        From ETH Zurich and the University of Zurich, working across hardware,
        EMG, controls and feedback.
      </SectionHeading>

      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
        {leads.map((lead, index) => (
          <li key={lead.name} className="group">
            <BlurFade inView delay={index * 0.06}>
              <div className="overflow-hidden rounded-card bg-panel">
                <img
                  src={lead.portrait}
                  alt=""
                  loading="lazy"
                  className="aspect-4/5 w-full object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
                />
              </div>
              <div className="px-1 pt-4">
                <p className="text-xs font-medium tracking-wider text-muted uppercase">
                  {lead.roles.join(" & ")} lead
                </p>
                <p className="mt-1 text-lg leading-snug">{lead.name}</p>
                <p className="mt-1 text-sm text-muted">{lead.program}</p>
              </div>
            </BlurFade>
          </li>
        ))}
      </ul>

      {/* Full roster, styled like the club's "Board of Directors" card. */}
      <BlurFade inView>
        <div className="mt-10 rounded-card bg-ink p-6 text-white md:p-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="text-sm text-white/60">Members by subteam</h3>
            <a
              href={site.clubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-white/60 transition-colors hover:text-white"
            >
              Part of {site.club} <ArrowUpRight className="size-4" />
            </a>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {subteams.map((team) => (
              <div key={team.id}>
                <h4 className="text-xl">{team.name}</h4>
                <ul className="mt-3 space-y-1.5 text-sm text-white/60">
                  {team.leads.map((lead) => (
                    <li key={lead.name} className="text-white">
                      {lead.name} <span className="text-white/40">· Lead</span>
                    </li>
                  ))}
                  {team.members.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </BlurFade>
    </Section>
  );
}
