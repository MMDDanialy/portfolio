import { describe, expect, test } from "vite-plus/test";
import { CAPABILITY_DOMAINS, TOTAL_SKILLS } from "./capabilities";
import { ELSEWHERE_LINKS, PROFILE, RESUME_OPTIONS, SECTIONS, getResume } from "./contact";
import { PROJECTS_FA } from "./i18n";
import {
  PROJECTS,
  getFigureNumber,
  getProject,
  projectHref,
} from "./projects";
import { RECORD_ENTRIES, isSecondaryRecord } from "./record";

describe("Selected Work data integrity", () => {
  test("includes all 8 documented projects with sequential figure IDs 01-08", () => {
    expect(PROJECTS).toHaveLength(8);
    expect(PROJECTS.map((p) => p.id)).toEqual([
      "01",
      "02",
      "03",
      "04",
      "05",
      "06",
      "07",
      "08",
    ]);

    const slugs = new Set(PROJECTS.map((p) => p.slug));
    expect(slugs.size).toBe(PROJECTS.length);
    for (const project of PROJECTS) {
      expect(project.cover).toMatch(/^\/images\/projects\/\d{2}-[a-z-]+\.webp$/);
    }
  });

  test("provides a complete Persian translation for every project slug", () => {
    for (const project of PROJECTS) {
      const fa = PROJECTS_FA[project.slug];
      expect(fa, `missing Persian translation for ${project.slug}`).toBeDefined();
      expect(fa.title.length).toBeGreaterThan(0);
      expect(fa.summary.length).toBeGreaterThan(0);
      expect(fa.description.length).toBeGreaterThan(0);
      expect(fa.highlights.length).toBeGreaterThan(0);
      expect(fa.badges.length).toBeGreaterThan(0);
      expect(fa.badges.length).toBeGreaterThanOrEqual(project.badges.length);
      expect(fa.plateCaption.length).toBeGreaterThan(0);
      // Persian copy must actually contain Persian characters.
      expect(fa.title).toMatch(/[\u0600-\u06FF]/);
    }
    // No orphan translation keys that would silently fall back to English.
    expect(Object.keys(PROJECTS_FA).sort()).toEqual(
      PROJECTS.map((p) => p.slug).sort(),
    );
  });

  test("marks Self-Repairing Learning System as the sole flagship", () => {
    const flagships = PROJECTS.filter((p) => p.flagship);
    expect(flagships).toHaveLength(1);
    expect(flagships[0].slug).toBe("self-repairing-learning-system");
  });

  test("keeps private and local-only projects free of public repository links", () => {
    for (const slug of ["jarvis", "social-media-data-api", "hampa"]) {
      const project = getProject(slug);
      expect(project).toBeDefined();
      expect(project?.links).toEqual([]);
      expect(project?.accessNote).toBeTruthy();
    }
  });

  test("formats figure numbers and deep links consistently", () => {
    expect(getFigureNumber("dadban")).toBe("Fig. 02");
    expect(projectHref("dadban")).toBe("#work/dadban");
    expect(getFigureNumber("missing-project")).toBeUndefined();
  });
});

describe("Capabilities ledger integrity", () => {
  test("contains 4 domains (A-D) and exactly 15 confirmed skills", () => {
    expect(CAPABILITY_DOMAINS.map((d) => d.id)).toEqual(["A", "B", "C", "D"]);
    expect(TOTAL_SKILLS).toBe(15);
  });

  test("every FigureRef resolves to an existing project and stays within <=3 refs", () => {
    for (const domain of CAPABILITY_DOMAINS) {
      for (const skill of domain.skills) {
        expect(skill.refs.length).toBeLessThanOrEqual(3);
        for (const slug of skill.refs) {
          expect(getProject(slug)).toBeDefined();
        }
      }
    }
  });

  test("keeps MCP Server Development unlinked and never cites DADBĀN for SQL", () => {
    const allSkills = CAPABILITY_DOMAINS.flatMap((d) => d.skills);
    const mcp = allSkills.find((s) => s.name === "MCP Server Development");
    const sql = allSkills.find((s) => s.name === "SQL");

    expect(mcp?.refs).toEqual([]);
    expect(sql?.refs).not.toContain("dadban");
    expect(sql?.refs).toContain("jarvis");
    expect(sql?.refs).toContain("social-media-data-api");
  });
});

describe("Record, Contact & privacy guardrails", () => {
  test("orders ongoing record entries before completed training entries", () => {
    const firstCompleted = RECORD_ENTRIES.findIndex((e) => !e.ongoing);
    const lastOngoing = RECORD_ENTRIES.reduce(
      (last, e, idx) => (e.ongoing ? idx : last),
      -1,
    );
    expect(lastOngoing).toBeLessThan(firstCompleted);
    expect(isSecondaryRecord("training")).toBe(true);
    expect(isSecondaryRecord("education")).toBe(false);
  });

  test("uses clean LinkedIn URL without mobile UTM query params and keeps all 6 sections", () => {
    const linkedin = ELSEWHERE_LINKS.find((l) => l.label === "LinkedIn");
    expect(linkedin?.href).toBe(
      "https://www.linkedin.com/in/mohammad-daniali-96995643b",
    );
    expect(linkedin?.href).not.toContain("utm_");
    expect(SECTIONS.map((s) => s.index)).toEqual([
      "00",
      "01",
      "02",
      "03",
      "04",
      "05",
    ]);
  });

  test("serves a language-aware public resume PDF (EN + FA) from root-stable paths", () => {
    expect(getResume("en")).toEqual({
      href: "/resume.pdf",
      filename: "Mohammad-Daniali-Resume-EN.pdf",
    });
    expect(getResume("fa")).toEqual({
      href: "/resume-fa.pdf",
      filename: "Mohammad-Daniali-Resume-FA.pdf",
    });
    expect(RESUME_OPTIONS.map((r) => r.lang)).toEqual(["en", "fa"]);
  });

  test("excludes private resume details and legacy image references", () => {
    const serialized = JSON.stringify({
      PROFILE,
      ELSEWHERE_LINKS,
      PROJECTS,
      CAPABILITY_DOMAINS,
      RECORD_ENTRIES,
    });
    expect(serialized).not.toContain("1386");
    expect(serialized).not.toContain("V3-E.jpg");
    // Phone number is an explicitly approved public contact detail (owner request).
    expect(PROFILE.phoneRaw).toBe("+989106118391");
    expect(serialized).not.toMatch(/\b09\d{9}\b/);
  });
});
