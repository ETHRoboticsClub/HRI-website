# ETH Robotics Club Human–Robot Interface

The project website for the team's EMG-controlled prosthetic hand, served at
hri.ethrobotics.ch. Built with Vite, React, TypeScript, Tailwind CSS v4 and
Motion, styled to match ethrobotics.ch.

## Development

Use Node.js 22 or 24.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

## Where things live

| Path                  | What                                                                  |
| --------------------- | --------------------------------------------------------------------- |
| `src/content/site.ts` | All copy and data: subteams, people, milestones, stats. Edit here first. |
| `src/sections/`       | One component per page section, in page order in `src/App.tsx`.       |
| `src/components/ui/`  | Components from shadcn/ui, Magic UI and Aceternity UI (see below).    |
| `src/index.css`       | Tailwind entry: the Satoshi font and theme colours. No other CSS.     |
| `public/assets/`      | Images, portraits and the ETHRC wordmark.                             |

To add a team member, add their name to the subteam in `src/content/site.ts`.
Leads need a portrait in `public/assets/`. The student count is computed from
the roster.

## UI components

The files in `src/components/ui/` were copied from these registries and lightly
adapted to the site's palette. `components.json` lets the shadcn CLI add more,
e.g. `npx shadcn@latest add "https://magicui.design/r/marquee.json"`.

- Magic UI: Border Beam, Blur Fade, Number Ticker, Scroll Progress
- Aceternity UI: Sparkles, Text Hover Effect
- Magic UI: Magic Card (partner cards)
- React Flow (`@xyflow/react`): the closed-loop diagram in `src/components/loop-diagram/`
- shadcn/ui: button variants

## Vercel

Import `ETHRoboticsClub/HRI-website` in the club's Vercel workspace. Use the
repository root and the Vite preset. Vercel runs `npm run build` and publishes
`dist`. The site does not require environment variables.
