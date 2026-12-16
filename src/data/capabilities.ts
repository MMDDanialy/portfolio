export type CapabilityDomainId = "A" | "B" | "C" | "D";

export interface CapabilitySkill {
  /** Exact confirmed skill name — do not rename or add. */
  name: string;
  /** Project slugs that are real evidence for this skill. Empty renders an em dash. */
  refs: string[];
}

export interface CapabilityDomain {
  id: CapabilityDomainId;
  title: string;
  note: string;
  skills: CapabilitySkill[];
}

export const CAPABILITY_DOMAINS: CapabilityDomain[] = [
  {
    id: "A",
    title: "AI & Machine Learning",
    note: "Research depth",
    skills: [
      {
        name: "Machine Learning & Deep Learning",
        refs: ["self-repairing-learning-system", "arduino-smart-greenhouse"],
      },
      {
        name: "Computer Vision",
        refs: ["self-repairing-learning-system", "arduino-smart-greenhouse"],
      },
      { name: "Object Detection", refs: ["self-repairing-learning-system"] },
      { name: "Knowledge Distillation", refs: ["self-repairing-learning-system"] },
    ],
  },
  {
    id: "B",
    title: "LLM & AI Systems",
    note: "Applied AI",
    skills: [
      { name: "Retrieval-Augmented Generation (RAG)", refs: ["dadban"] },
      {
        name: "LLM Application Development",
        refs: ["dadban", "virtual-perfume-lab", "jarvis"],
      },
      { name: "AI Agent Development", refs: ["jarvis"] },
      { name: "MCP Server Development", refs: [] },
    ],
  },
  {
    id: "C",
    title: "Software & Data Engineering",
    note: "Engineering backbone",
    skills: [
      {
        name: "Python",
        refs: ["social-media-data-api", "smart-dimension-tool", "arduino-smart-greenhouse"],
      },
      { name: "SQL", refs: ["jarvis", "social-media-data-api"] },
      { name: "API Development", refs: ["social-media-data-api"] },
      { name: "HTML / CSS", refs: ["dadban", "hampa"] },
    ],
  },
  {
    id: "D",
    title: "Systems & Tools",
    note: "Systems & tooling",
    skills: [
      { name: "Arduino & IoT Development", refs: ["arduino-smart-greenhouse"] },
      {
        name: "Git & GitHub",
        refs: ["self-repairing-learning-system", "dadban", "smart-dimension-tool"],
      },
      { name: "Linux & Server Administration", refs: ["social-media-data-api"] },
    ],
  },
];

export const TOTAL_SKILLS = CAPABILITY_DOMAINS.reduce((sum, domain) => sum + domain.skills.length, 0);
