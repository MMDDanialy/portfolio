# Project notes

freecode reads this file before every change. Add anything it should always remember about this project.

## Portfolio — Mohammad Daniali

- Stack: Vite+ React 19 + TypeScript, Bun. Entry: `src/App.tsx`; sections in `src/sections/`, styles split into `src/styles/{fonts,tokens,base,chrome,sections,plates}.css`.
- Content lives in `src/data/` (`projects.ts`, `capabilities.ts`, `record.ts`, `contact.ts`). Never invent metrics, years, or links — statuses must stay honest to the 8 project specs.
- `04 Record` dates are status-accurate placeholders (`Present` / `Ongoing` / `Completed`); replace with verified years when provided by the owner. Alavi High School is not listed yet.
- `public/fonts/` holds 7 self-hosted Latin WOFF2 files (Newsreader, IBM Plex Sans, IBM Plex Mono). `vite.config.ts` sets `server.allowedHosts` from `FREECODE_PREVIEW_HOST`.
- Private resume details (DOB, address, phone, old resume image) are intentionally excluded. "MCP Server Development" has no linked project evidence (`—`).
