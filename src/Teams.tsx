import { useRef, useState } from "react";

type Lead = { name: string; program: string; portrait?: string };
type Subteam = {
  id: string;
  name: string;
  leads: Lead[];
  members: string[];
  title: string;
  description: string;
  work: string[];
  visual: { file: string; alt: string; caption: string };
};

const marcos: Lead = {
  name: "Marcos Oriol Pagonabarraga",
  portrait: "/assets/lead-marcos.webp",
  program: "Neuroscience, University of Zurich",
};

const teams: Subteam[] = [
  {
    id: "hardware",
    name: "Hardware",
    members: [
      "Ali El Malti",
      "Clarence Provenaz",
      "Nicolas Blondon",
      "Radostin Zhelezchev",
      "Yann Royer",
    ],
    visual: {
      file: "/assets/finger-cad.webp",
      alt: "CAD rendering of the articulated prosthetic finger",
      caption: "Articulated finger CAD",
    },
    leads: [
      {
        name: "Yamane Alhaj Kaddour",
        portrait: "/assets/lead-yamane.webp",
        program: "MSc Mechanical Engineering, ETH Zurich",
      },
      {
        name: "Sophie Suh",
        program: "MSc Electrical Engineering, ETH Zurich",
        portrait: "/assets/lead-sophie.webp",
      },
    ],
    title: "Build a hand that can be repaired",
    description:
      "The hardware team designs a modular 3D-printed hand with replaceable finger assemblies and a passive wrist that can be repositioned by hand.",
    work: [
      "Replaceable 3D-printed finger modules",
      "Tendon and linkage actuation",
      "Passive wrist rotation",
    ],
  },
  {
    id: "emg",
    name: "EMG",
    members: ["Isabella Müller-Vogt", "Julia Todorov", "Michael Truong"],
    leads: [
      {
        name: "Rico Neu",
        program: "BSc Electrical Engineering, ETH Zurich",
        portrait: "/assets/lead-rico.webp",
      },
    ],
    visual: {
      file: "/assets/electrode-array.webp",
      alt: "Design overview of the dry-electrode array and acquisition board",
      caption: "EMG electrode array and acquisition board",
    },
    title: "Record muscle activity at the forearm",
    description:
      "We're developing a high-density surface electromyography (EMG) band. Its planned array uses 64 dry electrodes in four rings around the forearm to capture muscle activity for the controls team.",
    work: [
      "Dry-electrode array",
      "Multichannel signal acquisition",
      "Wearable forearm band",
    ],
  },
  {
    id: "feedback",
    name: "Feedback",
    members: ["Julia Todorov", "Kristiyan Gyorev", "Olga Mavromati"],
    visual: {
      file: "/assets/feedback-armband.webp",
      alt: "CAD rendering of segmented feedback armband laid out flat",
      caption: "Feedback armband CAD",
    },
    leads: [marcos],
    title: "Communicate through touch",
    description:
      "The feedback team is prototyping a forearm band that explores how vibration, pressure, and skin stretch can relay information through touch.",
    work: ["Vibration", "Pressure", "Skin stretch"],
  },
  {
    id: "controls",
    name: "Controls",
    members: [
      "Diana Vins",
      "Isabella Müller-Vogt",
      "Megh Mhatre",
      "Oliver Pettersson",
    ],
    visual: {
      file: "/assets/controls-model.webp",
      alt: "Digital hand model alongside plots of recorded signals",
      caption: "Controls model and signal traces",
    },
    leads: [
      {
        name: "Cyril Barthelet",
        portrait: "/assets/lead-cyril.webp",
        program: "MSc Robotics, Systems and Control, ETH Zurich",
      },
      marcos,
    ],
    title: "Turn muscle activity into motion",
    description:
      "The controls team filters and decodes surface EMG to estimate finger joint angles in real time. The model runs locally, with a webcam-based calibration workflow for new users.",
    work: [
      "Multichannel EMG processing",
      "Intention decoding",
      "Motor commands and calibration",
    ],
  },
];

export function TeamTabs() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  return (
    <div className="team-work" id="subteams">
      <h3>Explore the subteams</h3>
      <div className="team-tabs" role="tablist" aria-label="HRI subteams">
        {teams.map((team, index) => (
          <button
            key={team.id}
            ref={(element) => {
              tabs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`tab-${team.id}`}
            aria-selected={selected === index}
            aria-controls={`panel-${team.id}`}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => {
              const next = (
                {
                  ArrowRight: (index + 1) % teams.length,
                  ArrowLeft: (index + teams.length - 1) % teams.length,
                  Home: 0,
                  End: teams.length - 1,
                } as Record<string, number>
              )[event.key];
              if (next === undefined) return;
              event.preventDefault();
              setSelected(next);
              tabs.current[next]?.focus();
            }}
          >
            {team.name}
          </button>
        ))}
      </div>
      {teams.map((team, index) => (
        <div
          key={team.id}
          className="team-panel"
          role="tabpanel"
          id={`panel-${team.id}`}
          aria-labelledby={`tab-${team.id}`}
          hidden={selected !== index}
          tabIndex={0}
        >
          <div>
            <h4>{team.title}</h4>
            <p>{team.description}</p>
            <ul>
              {team.work.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <figure className="project-figure">
            <img src={team.visual.file} alt={team.visual.alt} loading="lazy" />
            <figcaption>{team.visual.caption}</figcaption>
          </figure>
        </div>
      ))}
    </div>
  );
}

export function TeamLeads() {
  const leads = new Map<string, { lead: Lead; roles: string[] }>();
  for (const team of teams) {
    for (const lead of team.leads) {
      const entry = leads.get(lead.name);
      if (entry) {
        entry.roles.push(team.name);
      } else {
        leads.set(lead.name, { lead, roles: [team.name] });
      }
    }
  }

  return (
    <section
      className="team-leads"
      id="team-leads"
      aria-labelledby="team-leads-title"
    >
      <h3 id="team-leads-title">Meet the team leads</h3>
      <div className="lead-grid">
        {Array.from(leads.values(), ({ lead, roles }) => (
          <article className="lead-card" key={lead.name}>
            <div className="lead-photo" aria-hidden="true">
              {lead.portrait ? (
                <img src={lead.portrait} alt="" loading="lazy" />
              ) : (
                <span>Portrait coming soon</span>
              )}
            </div>
            <div className="lead-copy">
              <span>{roles.join(" & ")} lead</span>
              <h4>{lead.name}</h4>
              <p>{lead.program}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function TeamRoster() {
  return (
    <section className="team-roster" aria-labelledby="team-roster-title">
      <h3 id="team-roster-title">Team members</h3>
      <div className="roster-grid">
        {teams.map((team) => (
          <div className="roster-group" key={team.id}>
            <h4>{team.name}</h4>
            <ul>
              {team.leads.map(({ name }) => (
                <li className="roster-lead" key={name}>
                  <span>{name}</span>
                  <span className="roster-role">Lead</span>
                </li>
              ))}
              {team.members.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
