import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Section, SectionHeading } from "@/components/section";
import { BlurFade } from "@/components/ui/blur-fade";
import { buttonVariants } from "@/components/ui/button";
import { leads, linkedin, people, site, subteams, teamSize, type Membership } from "@/content/site";
import { cn } from "@/lib/utils";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

/** A name that links to LinkedIn when a profile is on file. */
function PersonName({ name, className }: { name: string; className?: string }) {
  const url = linkedin[name];
  if (!url) return <span className={className}>{name}</span>;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("group/name inline-flex items-center gap-1.5 hover:underline hover:underline-offset-4", className)}
    >
      {name}
      <LinkedInIcon className="size-3.5 opacity-50 transition-opacity group-hover/name:opacity-100" />
      <span className="sr-only">(LinkedIn)</span>
    </a>
  );
}

export function Team() {
  return (
    <Section id="team">
      <SectionHeading id="team" number="04" label="Team" title={`${teamSize} Students, Founded September 2026`}>
        From ETH Zurich and the University of Zurich, working across hardware,
        EMG, controls and feedback.
      </SectionHeading>

      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
        {leads.map((lead, index) => (
          <li key={lead.name}>
            <BlurFade inView delay={index * 0.06} className="h-full">
              <LeadCard lead={lead} />
            </BlurFade>
          </li>
        ))}
      </ul>

      <BlurFade inView>
        <MembershipMatrix />
      </BlurFade>
    </Section>
  );
}

function LeadCard({ lead }: { lead: (typeof leads)[number] }) {
  const url = linkedin[lead.name];
  return (
    <article className="group relative isolate flex aspect-3/4 flex-col justify-end overflow-hidden rounded-card bg-panel text-white">
      <img
        src={lead.portrait}
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-10 size-full object-cover transition duration-700 group-hover:scale-105"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/25 to-transparent to-60%" />

      <ul className="absolute top-3 left-3 flex flex-wrap gap-1.5">
        {lead.roles.map((role) => (
          <li key={role} className="rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-medium text-ink backdrop-blur">
            {role} lead
          </li>
        ))}
      </ul>
      {url && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${lead.name} on LinkedIn`}
          className="absolute top-3 right-3 grid size-8 place-items-center rounded-full bg-white/90 text-ink backdrop-blur transition hover:bg-white"
        >
          <LinkedInIcon className="size-3.5" />
        </a>
      )}

      <div className="p-3.5 md:p-5">
        <h3 className="text-base leading-snug md:text-xl">{lead.name}</h3>
        <p className="mt-1 text-xs leading-snug text-white/70 md:text-sm">{lead.program}</p>
      </div>
    </article>
  );
}

/**
 * Who is in which subteam, as a grid of people × subteams. People in several
 * subteams show up as several marks on one row. Filter by subteam to focus.
 */
function MembershipMatrix() {
  const [filter, setFilter] = useState<string | null>(null);
  const [hoveredTeam, setHoveredTeam] = useState<string | null>(null);
  const rows = filter ? people.filter((person) => person.teams[filter]) : people;
  const count = (teamId: string) => people.filter((person) => person.teams[teamId]).length;

  // Show the bottom fade only while more rows are hidden below.
  const scroller = useRef<HTMLDivElement>(null);
  const [moreBelow, setMoreBelow] = useState(true);
  // Uses the table's layout height: scrollHeight also counts rows that are
  // mid-slide (transformed), which would keep the fade on after filtering.
  const updateFade = () => {
    const el = scroller.current;
    const table = el?.querySelector("table");
    if (el && table) setMoreBelow(el.scrollTop + el.clientHeight < table.offsetHeight - 4);
  };
  useEffect(() => {
    // Re-check whenever the table changes height.
    const table = scroller.current?.querySelector("table");
    if (!table) return;
    const observer = new ResizeObserver(updateFade);
    observer.observe(table);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mt-10 overflow-hidden rounded-card bg-ink text-white">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 p-5 md:px-8 md:py-6">
        <div>
          <h3 className="text-2xl tracking-tight">Who works on what</h3>
          <p className="mt-1 text-sm text-white/55">
            {rows.length} of {people.length} people
            {filter && ` · ${subteams.find((team) => team.id === filter)?.name}`}
          </p>
        </div>
        <div role="group" aria-label="Filter by subteam" className="flex flex-wrap gap-1.5">
          {[{ id: null, name: "All" }, ...subteams].map((team) => (
            <button
              key={team.id ?? "all"}
              type="button"
              aria-pressed={filter === team.id}
              onClick={() => setFilter(team.id)}
              className={cn(
                "relative rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-wider uppercase transition-colors",
                filter === team.id ? "border-transparent text-ink" : "border-white/20 text-white/60 hover:text-white",
              )}
            >
              {filter === team.id && (
                <motion.span
                  layoutId="matrix-filter"
                  className="absolute inset-0 rounded-full bg-white"
                  transition={{ type: "spring", bounce: 0.15, duration: 0.45 }}
                />
              )}
              <span className="relative">{team.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="px-2 pb-3 md:px-6 md:pb-5">
        {/* Capped height with its own thin scrollbar; the header row stays pinned. */}
        <div className="relative">
          <div ref={scroller} onScroll={updateFade} className="max-h-[27rem] overflow-y-auto pr-1 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,.22)_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/20 [&::-webkit-scrollbar-track]:bg-transparent">
        <table className="w-full table-fixed border-separate border-spacing-0">
          <caption className="sr-only">Subteam membership of every team member</caption>
          <thead>
            <tr>
              <th scope="col" className="sticky top-0 z-10 w-auto bg-ink py-3 pl-3 text-left text-xs font-medium tracking-wider text-white/45 uppercase">
                Name
              </th>
              {subteams.map((team) => (
                <th
                  key={team.id}
                  scope="col"
                  onMouseEnter={() => setHoveredTeam(team.id)}
                  onMouseLeave={() => setHoveredTeam(null)}
                  className="sticky top-0 z-10 w-12 bg-ink py-1.5 text-center sm:w-20 md:w-32 lg:w-44"
                >
                  <button
                    type="button"
                    onClick={() => setFilter(filter === team.id ? null : team.id)}
                    className={cn(
                      "rounded-full px-1.5 py-1.5 text-xs font-medium tracking-wider uppercase transition-colors md:px-2.5",
                      filter === team.id || hoveredTeam === team.id ? "text-white" : "text-white/45",
                    )}
                  >
                    <span className="md:hidden">{team.short}</span>
                    <span className="hidden md:inline">{team.name}</span>
                    <span className="ml-1 hidden text-white/35 md:inline">{count(team.id)}</span>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {rows.map((person) => (
                <motion.tr
                  key={person.name}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="group/row"
                >
                  <th
                    scope="row"
                    className="rounded-l-xl border-t border-white/[.07] py-2 pl-3 text-left font-normal transition-colors group-hover/row:bg-white/[.04] md:py-2.5"
                  >
                    <PersonName name={person.name} className="text-sm leading-snug break-words text-white/90 md:text-base" />
                  </th>
                  {subteams.map((team, index) => (
                    <td
                      key={team.id}
                      className={cn(
                        "border-t border-white/[.07] text-center transition-colors group-hover/row:bg-white/[.04]",
                        index === subteams.length - 1 && "rounded-r-xl",
                        hoveredTeam === team.id && "bg-white/[.04]",
                      )}
                    >
                      <Mark role={person.teams[team.id]} team={team.name} />
                    </td>
                  ))}
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>

          </div>
          {/* Hint that the list continues. */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-ink to-transparent transition-opacity duration-300",
              moreBelow ? "opacity-100" : "opacity-0",
            )}
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 px-3 text-sm text-white/50">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-2">
              <Mark role="lead" team="" /> Lead
            </span>
            <span className="flex items-center gap-2">
              <Mark role="member" team="" /> Member
            </span>
          </div>
          <a
            href={site.joinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "white" })}
          >
            Want to join us?
            <ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

function Mark({ role, team }: { role?: Membership; team: string }) {
  if (!role) return <span aria-hidden="true" className="inline-block size-1 rounded-full bg-white/15" />;
  const label = team ? `${role === "lead" ? "Lead" : "Member"}, ${team}` : undefined;
  return role === "lead" ? (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      className="inline-grid size-4 place-items-center rounded-full ring-1 ring-white ring-offset-2 ring-offset-ink"
    >
      <span className="size-2.5 rounded-full bg-white" />
    </span>
  ) : (
    <span role={label ? "img" : undefined} aria-label={label} className="inline-block size-2.5 rounded-full bg-white/70" />
  );
}
