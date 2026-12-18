# Project notes

freecode reads this file before every change. Add anything it should always remember about this project.

## Portfolio — Mohammad Daniali

- Stack: Vite+ React 19 + TypeScript, Bun. Entry: `src/App.tsx`; sections in `src/sections/`, styles split into `src/styles/{fonts,tokens,base,chrome,sections,plates}.css`.
- Content lives in `src/data/` (`projects.ts`, `capabilities.ts`, `record.ts`, `contact.ts`). Never invent metrics, years, or links — statuses must stay honest to the 8 project specs.
- `04 Record` dates are status-accurate placeholders (`Present` / `Ongoing` / `Completed`); replace with verified years when provided by the owner. Alavi High School is not listed yet.
- `public/fonts/` holds 7 self-hosted Latin WOFF2 files (Newsreader, IBM Plex Sans, IBM Plex Mono). `vite.config.ts` sets `server.allowedHosts` from `FREECODE_PREVIEW_HOST`.
- Private resume details (DOB, address, phone, old resume image) are intentionally excluded. "MCP Server Development" has no linked project evidence (`—`).
- `vite.config.ts` sets `build.cssMinify: false`: the default minifier dropped the unprefixed `backdrop-filter` in production CSS, which silenced liquid-glass blur on Cloudflare Pages. Keep it off (or verify both `backdrop-filter` and `-webkit-backdrop-filter` survive the build).
- Hero instrument (`HeroSchematic` in `src/components/Plates.tsx`) mirrors the real Fig. 01 distillation pipeline. Motion: SMIL packets travel exact hidden paths (`#hero-path-*`) via `animateMotion`/`mpath`; CSS drives `.dg-flow` dashes, `.dg-port` arrival flashes, `.dg-kd-box` breathing, `.dg-ripple`, `.dg-scan`, `.dg-live-dot`. All motion is skipped when `prefers-reduced-motion` is set. Modal content is portaled to `document.body` so the sticky header never covers it.
- Mobile: S21 FE (`360–412px`) is the reference width; the theme droplet stays top-right on all breakpoints (`scale(0.9)` under 640px).
- GitHub remote `MMDDanialy/portfolio` (public); pushes to `main` trigger the Cloudflare Pages workflow to `mohammad-daniali-portfolio.pages.dev`. `gh` login may need a fresh device flow after workspace restarts.
