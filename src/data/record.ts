export type RecordKind = "education" | "research" | "practice" | "training" | "award";

export interface RecordEntry {
  kind: RecordKind;
  title: string;
  meta: string[];
  detail?: string;
  /** Displayed in the Left Rail with tabular numerals. */
  date: string;
  /** Shows the date in the amber "in progress / present" treatment. */
  ongoing?: boolean;
}

export const RECORD_KIND_LABELS: Record<RecordKind, string> = {
  education: "Education",
  research: "Research",
  practice: "Practice",
  training: "Training",
  award: "Award",
};

export function isSecondaryRecord(kind: RecordKind): boolean {
  return kind === "training" || kind === "award";
}

/**
 * Single chronological ledger, newest first.
 * Primary entries (education, research, practice) use serif H3;
 * secondary entries (training, award) use medium body typography.
 * Dates are status-accurate: no start, completion or graduation year is invented.
 * When verified years are supplied, replace the `date` strings below and reorder.
 */
export const RECORD_ENTRIES: RecordEntry[] = [
  {
    kind: "education",
    title: "B.Sc. in Computer Engineering",
    meta: ["Islamic Azad University, Tehran Central Branch"],
    detail: "Current student.",
    date: "Present",
    ongoing: true,
  },
  {
    kind: "research",
    title: "Self-Repairing Learning System",
    meta: ["Independent research · Knowledge distillation for edge vision"],
    detail: "Training pipeline tested; full GPU training and the self-repair loop in progress.",
    date: "Ongoing",
    ongoing: true,
  },
  {
    kind: "training",
    title: "Practical MCP Training",
    meta: ["Hamrah-e Avval Academy"],
    date: "Completed",
  },
  {
    kind: "training",
    title: "Claude Code in Action",
    meta: ["Anthropic Academy"],
    date: "Completed",
  },
  {
    kind: "training",
    title: "RAG",
    meta: ["Hamrah-e Avval Academy"],
    date: "Completed",
  },
  {
    kind: "training",
    title: "Google Cybersecurity Certificate",
    meta: ["Google"],
    date: "Completed",
  },
];
