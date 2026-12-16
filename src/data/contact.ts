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
} as const;

export const EMAIL_HREF = `mailto:${PROFILE.email}`;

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
