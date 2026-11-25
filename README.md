# ETH Robotics Club Human–Robot Interface

The project website for the team's EMG-controlled prosthetic arm. It uses Vite,
React, and TypeScript and preserves the layout and artwork of the original draft.

## Development

Use Node.js 22 or 24.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Page content lives in `src/App.tsx`, navigation in `src/Navigation.tsx`, and
styles in `src/styles.css`. Put team photos and CAD renders in `public/assets/`
and replace their corresponding placeholders when the assets are ready.

## Vercel

Import `ETHRoboticsClub/HRI-website` in the club's Vercel workspace. Use
the repository root and the Vite preset. Vercel runs `npm run build` and
publishes `dist`. The site does not require environment variables.
