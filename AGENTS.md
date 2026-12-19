# Project notes

freecode reads this file before every change. Add anything it should always remember about this project.

## Portfolio — Mohammad Daniali

- Stack: Vite+ React 19 + TypeScript, Bun. Entry: `src/App.tsx`; sections in `src/sections/`, styles split into `src/styles/{fonts,tokens,base,chrome,sections,plates}.css`.
- Content lives in `src/data/` (`projects.ts`, `capabilities.ts`, `record.ts`, `contact.ts`). Never invent metrics, years, or links — statuses must stay honest to the 8 project specs.
- `04 Record` dates are status-accurate placeholders (`Present` / `Ongoing` / `Completed`); replace with verified years when provided by the owner. Alavi High School is not listed yet.
- `public/fonts/` holds 7 self-hosted Latin WOFF2 files (Newsreader, IBM Plex Sans, IBM Plex Mono). `vite.config.ts` sets `server.allowedHosts` from `FREECODE_PREVIEW_HOST`.
- Private resume details (DOB, address, old resume image) are intentionally excluded. The phone number `+98 910 611 8391` is shown in the Contact section by explicit owner request. "MCP Server Development" has no linked project evidence (`—`).
- Public resume: `RESUME_ASSETS` in `src/data/contact.ts` maps language → `{ href, filename }`; `getResume(lang)` drives the desktop header and Index nav sheet (label shows the language code: `Resume (EN)` / `رزومه (FA)`), never a hero CTA. EN → `/resume.pdf` (`Mohammad-Daniali-Resume-EN.pdf`), FA → `/resume-fa.pdf` (`Mohammad-Daniali-Resume-FA.pdf`). In the Contact "Elsewhere" row, BOTH editions are listed via `RESUME_OPTIONS` with explicit `Resume · EN` / `Resume · FA` labels so visitors can pick either language.
- Resume PDFs are the owner's originals, unmodified in content (DOB, address, phones, photo all kept).
- Both resume PDFs are built with `scripts/make-resume-pdf.py` (uv + Pillow + numpy + img2pdf) from the owner's resume images: EN from `uploads/photo_2026-12-14_20-16-14.jpg`; FA from `uploads/V3.webp`. **NEVER redact or modify resume content** — the owner explicitly required both PDFs to stay faithful to the originals (DOB, address, phones, photo all kept; no `--redact` rects). Only layout conversion is applied: A4 @ 150 DPI (1240×1754), centered on a background sampled from the image corner, light unsharp after upscale. Metadata title/subject localized.
- `vite.config.ts` sets `build.cssMinify: false`: the default minifier dropped the unprefixed `backdrop-filter` in production CSS, which silenced liquid-glass blur on Cloudflare Pages. Keep it off (or verify both `backdrop-filter` and `-webkit-backdrop-filter` survive the build).
- Hero instrument (`HeroSchematic` in `src/components/Plates.tsx`) mirrors the real Fig. 01 distillation pipeline. Motion: SMIL packets travel exact hidden paths (`#hero-path-*`) via `animateMotion`/`mpath`; CSS drives `.dg-flow` dashes, `.dg-port` arrival flashes, `.dg-kd-box` breathing, `.dg-ripple`, `.dg-scan`, `.dg-live-dot`. All motion is skipped when `prefers-reduced-motion` is set. Modal content is portaled to `document.body` so the sticky header never covers it.
- Mobile: S21 FE (`360–412px`) is the reference width; the theme droplet stays top-right on all breakpoints (`scale(0.9)` under 640px).
- GitHub remote `MMDDanialy/portfolio` (public); pushes to `main` trigger the Cloudflare Pages workflow to `mohammad-daniali-portfolio.pages.dev`. `gh` login may need a fresh device flow after workspace restarts.
