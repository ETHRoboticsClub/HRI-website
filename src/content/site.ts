// All page copy and data lives here. Components only handle presentation.

export const site = {
  name: "Human–Robot Interface",
  club: "ETH Robotics Club",
  clubUrl: "https://www.ethrobotics.ch/",
  contactUrl: "https://www.ethrobotics.ch/#contact",
  joinUrl: "https://tally.so/r/Pdod21",
  status: "Prototype in development · Nov 2026",
};

export const navLinks = [
  { id: "technology", label: "Technology" },
  { id: "subteams", label: "Subteams" },
  { id: "roadmap", label: "Roadmap" },
  { id: "team", label: "Team" },
  { id: "partner", label: "Partner" },
] as const;

/** One block in the closed-loop diagram. The specs describe the in-house hardware. */
export type LoopStep = {
  id: "user" | "detect" | "decode" | "actuate" | "feel";
  label: string;
  title: string;
  specs: string[];
};

export const loopSteps: LoopStep[] = [
  {
    id: "user",
    label: "User",
    title: "Intent",
    specs: ["Residual forearm muscles", "Below-elbow limb loss"],
  },
  {
    id: "detect",
    label: "01 Detect",
    title: "EMG band",
    specs: ["64 dry electrodes in 4 rings", "8 × ADS1298 · 24-bit · 2 kHz"],
  },
  {
    id: "decode",
    label: "02 Decode",
    title: "Intent decoder",
    specs: ["Multichannel EMG filtering", "Finger joint angles in real time", "Runs locally · webcam calibration"],
  },
  {
    id: "actuate",
    label: "03 Actuate",
    title: "Prosthetic hand",
    specs: ["Tendon and linkage actuation", "Replaceable finger modules", "Passive wrist rotation"],
  },
  {
    id: "feel",
    label: "04 Feel",
    title: "Feedback band",
    specs: ["Segmented forearm band", "Vibration · pressure · skin stretch"],
  },
];

/** The signal carried between two steps, in loop order. */
export const loopSignals: { from: LoopStep["id"]; to: LoopStep["id"]; label: string }[] = [
  { from: "user", to: "detect", label: "Muscle activity" },
  { from: "detect", to: "decode", label: "64-channel sEMG" },
  { from: "decode", to: "actuate", label: "Joint angle targets" },
  { from: "actuate", to: "feel", label: "Contact" },
  { from: "feel", to: "user", label: "Touch on the skin" },
];

export type Milestone = {
  status: "Current" | "In progress" | "Next" | "Later";
  title: string;
  description: string;
};

export const milestones: Milestone[] = [
  {
    status: "Current",
    title: "Mechanical architecture",
    description:
      "Hand design and selection of motors, joints and tendon routing.",
  },
  {
    status: "In progress",
    title: "EMG sensing and control",
    description:
      "Dry-electrode band, signal acquisition and the decoding model.",
  },
  {
    status: "Next",
    title: "First functional prototype",
    description:
      "Hand control using a commercial eight-channel EMG armband as a baseline.",
  },
  {
    status: "Later",
    title: "Second prototype",
    description:
      "Integrates the in-house EMG band, a custom sleeve and the feedback band.",
  },
];

export type Person = { name: string; program: string; portrait: string };

export type Image = { src: string; alt: string; caption: string };

export type Subteam = {
  id: string;
  name: string;
  /** Column header on narrow screens. */
  short: string;
  title: string;
  description: string;
  focus: string[];
  images: Image[];
  leads: Person[];
  members: string[];
};

const marcos: Person = {
  name: "Marcos Oriol Pagonabarraga",
  program: "Neuroscience, University of Zurich",
  portrait: "/assets/lead-marcos.webp",
};

export const subteams: Subteam[] = [
  {
    id: "hardware",
    name: "Hardware",
    short: "HW",
    title: "A hand you can repair",
    description:
      "A modular 3D-printed hand with replaceable finger assemblies and a passive wrist that can be repositioned by hand.",
    focus: [
      "Replaceable finger modules",
      "Tendon and linkage actuation",
      "Passive wrist rotation",
    ],
    images: [
      {
        src: "/assets/finger-cad.webp",
        alt: "CAD rendering of the articulated prosthetic finger",
        caption: "Finger CAD",
      },
      {
        src: "/assets/finger-prototype.webp",
        alt: "3D-printed prototype of the articulated finger",
        caption: "Printed finger prototype",
      },
      {
        src: "/assets/wrist-prototype.webp",
        alt: "CAD rendering of a wrist component",
        caption: "Wrist CAD",
      },
    ],
    leads: [
      {
        name: "Yamane Alhaj Kaddour",
        program: "MSc Mechanical Engineering, ETH Zurich",
        portrait: "/assets/lead-yamane.webp",
      },
      {
        name: "Sophie Suh",
        program: "MSc Electrical Engineering, ETH Zurich",
        portrait: "/assets/lead-sophie.webp",
      },
    ],
    members: [
      "Ali El Malti",
      "Clarence Provenaz",
      "Nicolas Blondon",
      "Radostin Zhelezchev",
      "Yann Royer",
    ],
  },
  {
    id: "emg",
    name: "EMG",
    short: "EMG",
    title: "Recording muscle activity",
    description:
      "A high-density surface EMG band: 64 dry electrodes in four rings around the forearm, read by an eight-chip acquisition board.",
    focus: [
      "Dry-electrode array",
      "Multichannel acquisition",
      "Wearable forearm band",
    ],
    images: [
      {
        src: "/assets/electrode-array.webp",
        alt: "Diagram of the flexible dry-electrode array and its acquisition board",
        caption: "Electrode array and acquisition board",
      },
    ],
    leads: [
      {
        name: "Rico Neu",
        program: "BSc Electrical Engineering, ETH Zurich",
        portrait: "/assets/lead-rico.webp",
      },
    ],
    members: ["Isabella Müller-Vogt", "Julia Todorov", "Marcos Oriol Pagonabarraga", "Michael Truong"],
  },
  {
    id: "controls",
    name: "Controls",
    short: "Ctrl",
    title: "From EMG to finger angles",
    description:
      "Filters and decodes surface EMG to estimate finger joint angles in real time. The model runs locally and new users calibrate it with a webcam.",
    focus: [
      "EMG filtering",
      "Intent decoding",
      "Webcam calibration",
    ],
    images: [
      {
        src: "/assets/controls-model.webp",
        alt: "Digital hand model next to plots of EMG channels and decoded finger angles",
        caption: "Hand model with live EMG and decoded angles",
      },
      {
        src: "/assets/controls-mov2semg.webp",
        alt: "Animation of a simulated forearm with muscles and electrodes, generating eight channels of sEMG from a hand movement",
        caption: "Hand movement to sEMG data generation tool",
      },
    ],
    leads: [
      {
        name: "Cyril Barthelet",
        program: "MSc Robotics, Systems and Control, ETH Zurich",
        portrait: "/assets/lead-cyril.webp",
      },
      marcos,
    ],
    members: [
      "Isabella Müller-Vogt",
      "Megh Mhatre",
      "Oliver Pettersson",
    ],
  },
  {
    id: "feedback",
    name: "Feedback",
    short: "FB",
    title: "Touch through the forearm",
    description:
      "A segmented forearm band that tests vibration, pressure and skin stretch as ways to signal contact.",
    focus: ["Vibration", "Pressure", "Skin stretch"],
    images: [
      {
        src: "/assets/feedback-armband.webp",
        alt: "CAD rendering of the segmented feedback armband laid flat",
        caption: "Feedback armband CAD",
      },
    ],
    leads: [marcos],
    members: ["Julia Todorov", "Kristiyan Gyorev", "Olga Mavromati"],
  },
];

/**
 * LinkedIn profile URLs, keyed by the person's name exactly as written above.
 * People without an entry are shown without a link.
 */
export const linkedin: Record<string, string> = {
  "Yamane Alhaj Kaddour": "https://www.linkedin.com/in/yamanehk/",
  "Sophie Suh": "https://www.linkedin.com/in/sophie-suh2004/",
  "Ali El Malti": "https://www.linkedin.com/in/ali-el-malti-1a8996257/",
  "Clarence Provenaz": "https://www.linkedin.com/in/clarence-provenaz-6b0a4a231/",
  "Nicolas Blondon": "https://www.linkedin.com/in/nicolas-blondon/",
  "Radostin Zhelezchev": "https://www.linkedin.com/in/radostin-zhelezchev-ab9abb3b2/",
  "Yann Royer": "https://www.linkedin.com/in/yann-miguel-royer/",
  "Rico Neu": "https://www.linkedin.com/in/rico-neu-a7168039b/",
  "Isabella Müller-Vogt": "https://www.linkedin.com/in/isabellamueller-vogt/",
  "Michael Truong": "https://www.linkedin.com/in/truongmichael1/",
  "Cyril Barthelet": "https://www.linkedin.com/in/cyril-barthelet/",
  "Megh Mhatre": "https://www.linkedin.com/in/megh-mhatre/",
  "Oliver Pettersson": "https://www.linkedin.com/in/yngve-oliver-akbar-pettersson/",
  "Kristiyan Gyorev": "https://www.linkedin.com/in/kristiyan-gyorev-8403a423b/",
  "Olga Mavromati": "https://www.linkedin.com/in/olga-mavromati/",
  "Marcos Oriol Pagonabarraga": "https://www.linkedin.com/in/marcos-oriol-pagonabarraga-a9a590143/",
};

export type Membership = "lead" | "member";

/** Everyone once, in roster order, with their role in each subteam they belong to. */
export const people = (() => {
  const byName = new Map<string, { name: string; teams: Record<string, Membership> }>();
  for (const team of subteams) {
    const roles: [string, Membership][] = [
      ...team.leads.map((lead): [string, Membership] => [lead.name, "lead"]),
      ...team.members.map((name): [string, Membership] => [name, "member"]),
    ];
    for (const [name, role] of roles) {
      const person = byName.get(name) ?? { name, teams: {} };
      person.teams[team.id] = role;
      byName.set(name, person);
    }
  }
  return [...byName.values()];
})();

/** Leads listed once each, with every subteam they lead. */
export const leads = (() => {
  const byName = new Map<string, Person & { roles: string[] }>();
  for (const team of subteams) {
    for (const lead of team.leads) {
      const entry = byName.get(lead.name) ?? { ...lead, roles: [] };
      entry.roles.push(team.name);
      byName.set(lead.name, entry);
    }
  }
  return [...byName.values()];
})();

/** Everyone on the team, counted once even if they sit in several subteams. */
export const teamSize = new Set(
  subteams.flatMap((team) => [...team.leads.map((lead) => lead.name), ...team.members]),
).size;

export const stats = [
  { value: teamSize, label: "Students" },
  { value: subteams.length, label: "Subteams" },
  { value: 64, label: "Dry electrodes" },
  { value: 2, label: "Universities" },
];

export const supportAreas = [
  "Components and fabrication",
  "Technical mentorship",
  "Prototype funding",
];
