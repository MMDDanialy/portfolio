import type { Lang } from "./i18n";

export interface ContactLink {
  label: string;
  handle: string;
  href: string;
}

export const PROFILE = {
  name: "Mohammad Daniali",
  role: "AI & Software Developer / ML Researcher",
  location: "Tehran, Iran",
  email: "mmd.danialy@gmail.com",
  phone: "+98 910 611 8391",
  phoneRaw: "+989106118391",
} as const;

export const EMAIL_HREF = `mailto:${PROFILE.email}`;
export const PHONE_HREF = `tel:${PROFILE.phoneRaw}`;

export interface ResumeAsset {
  /** Root-stable path served from `public/`. */
  href: string;
  /** Clean filename offered to the browser on download. */
  filename: string;
}

/**
 * Public resume PDFs — one per language, faithful to the owner's originals:
 *   EN → `public/resume.pdf`     FA → `public/resume-fa.pdf`
 * Built with `scripts/make-resume-pdf.py` (A4 @ 150 DPI, no content edits).
 * Every download filename carries its language code so files stay identifiable.
 */
export const RESUME_ASSETS: Record<Lang, ResumeAsset> = {
  en: { href: "/resume.pdf", filename: "Mohammad-Daniali-Resume-EN.pdf" },
  fa: { href: "/resume-fa.pdf", filename: "Mohammad-Daniali-Resume-FA.pdf" },
};

/** Both resume editions, in display order (used by the Contact section). */
export const RESUME_OPTIONS: Array<{ lang: Lang } & ResumeAsset> = [
  { lang: "en", ...RESUME_ASSETS.en },
  { lang: "fa", ...RESUME_ASSETS.fa },
];

/** Returns the resume PDF matching the active interface language. */
export function getResume(lang: Lang): ResumeAsset {
  return RESUME_ASSETS[lang];
}

export const ELSEWHERE_LINKS: ContactLink[] = [
  {
    label: "GitHub",
    handle: "@MMDDanialy",
    href: "https://github.com/MMDDanialy",
  },
  {
    label: "LinkedIn",
    handle: "Mohammad Daniali",
    href: "https://www.linkedin.com/in/mohammad-daniali-96995643b",
  },
];

export interface SectionMeta {
  id: string;
  index: string;
  name: string;
  /** Short descriptor shown in the TOC and section rail. */
  note: string;
}

export const SECTIONS: SectionMeta[] = [
  { id: "hero", index: "00", name: "Index", note: "Introduction" },
  { id: "about", index: "01", name: "About", note: "Profile" },
  { id: "work", index: "02", name: "Selected Work", note: "Eight documented projects" },
  { id: "capabilities", index: "03", name: "Capabilities", note: "The capability ledger" },
  { id: "record", index: "04", name: "Record", note: "Education, research, practice" },
  { id: "contact", index: "05", name: "Contact", note: "The reply slip" },
];
