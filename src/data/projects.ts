export type ProjectCategory = "ml" | "llm" | "software" | "embedded";

export type BadgeTone = "active" | "progress" | "neutral";

export type DiagramId =
  | "distill"
  | "dadban"
  | "perfume"
  | "jarvis"
  | "socialapi"
  | "dimension"
  | "greenhouse"
  | "hampa";

export type ProjectLinkKind = "repo" | "live" | "article";

export interface ProjectLink {
  kind: ProjectLinkKind;
  label: string;
  href: string;
}

export interface ProjectBadge {
  label: string;
  tone: BadgeTone;
}

export interface Project {
  /** Two-digit figure number, e.g. "01". */
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  /** One-line positioning above the summary. */
  kicker: string;
  summary: string;
  description: string;
  /** Verified, spec-backed facts only. */
  highlights: string[];
  stack: string[];
  badges: ProjectBadge[];
  links: ProjectLink[];
  /** Shown when a project is local-only or private. */
  accessNote?: string;
  diagram: DiagramId;
  cover: string;
  plateCaption: string;
  flagship?: boolean;
  alt: string;
}

export const CATEGORY_LABELS: Record<ProjectCategory | "all", string> = {
  all: "All work",
  ml: "AI & ML",
  llm: "Applied AI",
  software: "Software",
  embedded: "Embedded",
};

export const CATEGORY_ORDER: Array<ProjectCategory | "all"> = [
  "all",
  "ml",
  "llm",
  "software",
  "embedded",
];

export const PROJECTS: Project[] = [
  {
    id: "01",
    slug: "self-repairing-learning-system",
    title: "Self-Repairing Learning System",
    category: "ml",
    flagship: true,
    kicker: "Adaptive knowledge distillation · Edge computer vision",
    summary:
      "A research pipeline that compresses a heavy detector into an edge-sized student — and is being built to notice when its own predictions slip.",
    description:
      "Self-Repairing Learning System studies adaptive knowledge distillation from YOLO11x to YOLO11n for single-class person detection on P-DESTRE, targeting a Raspberry Pi 5 edge device. Detection and localization heads use DFL and feature-based distillation, and the training engine is covered by CPU and integration tests. Full Tesla T4 GPU training and the self-repair loop are still in progress.",
    highlights: [
      "Teacher → student: YOLO11x → YOLO11n, person single-class",
      "P-DESTRE dataset · Raspberry Pi 5 edge target",
      "DFL + feature-based distillation on detection and localization heads",
      "Training engine with CPU and integration tests",
    ],
    stack: ["YOLO11x → YOLO11n", "DFL / Feature KD", "P-DESTRE", "Raspberry Pi 5"],
    badges: [
      { label: "Pipeline tested", tone: "active" },
      { label: "Self-repair loop in progress", tone: "progress" },
    ],
    links: [
      {
        kind: "repo",
        label: "Source on GitHub",
        href: "https://github.com/MMDDanialy/Self-Repairing-Learning-System",
      },
    ],
    diagram: "distill",
    cover: "/images/projects/01-self-repairing.webp",
    plateCaption: "Distillation path — teacher → student → edge target, with the repair loop in progress.",
    alt: "Schematic: a YOLO11x teacher and YOLO11n student feed an adaptive knowledge-distillation block, which produces single-class person detection and a Raspberry Pi 5 edge target. A dashed self-repair path is marked in progress.",
  },
  {
    id: "02",
    slug: "dadban",
    title: "DADBĀN",
    category: "llm",
    kicker: "Iranian LegalTech · Persian / RTL modular monolith",
    summary:
      "A Persian-first legal assistant that answers from your documents — and shows its citations.",
    description:
      "DADBĀN is a Persian and RTL LegalTech modular monolith for contract analysis and legal retrieval. A four-layer PDF contract analysis pipeline feeds a legal RAG layer, and answers pass through six-dimension citation verification. A seven-dimension evaluation engine and role-based access control sit around the core.",
    highlights: [
      "Legal RAG over Persian documents",
      "Six-dimension citation verification",
      "Four-layer PDF contract analysis pipeline",
      "Seven-dimension evaluation engine",
      "Role-based access control (RBAC)",
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Express 4",
      "Cloud Firestore",
      "Firebase Auth",
      "Gemini (@google/genai)",
      "pdfjs-dist",
    ],
    badges: [{ label: "Persian / RTL", tone: "neutral" }],
    links: [{ kind: "repo", label: "Source on GitHub", href: "https://github.com/MMDDanialy/DADB-N" }],
    diagram: "dadban",
    cover: "/images/projects/02-dadban.webp",
    plateCaption: "Contract analysis → legal RAG → cited answer → verification.",
    alt: "Schematic: a PDF contract passes through a four-layer analysis block into legal RAG and produces a cited answer; a row of six checked boxes below represents six-dimension citation verification.",
  },
  {
    id: "03",
    slug: "virtual-perfume-lab",
    title: "Virtual Perfume Lab",
    category: "llm",
    kicker: "Applied AI · Fragrance formulation",
    summary:
      "A virtual perfumery where deterministic engines do the chemistry and Gemini adds a grounded critique.",
    description:
      "Virtual Perfume Lab places eight deterministic engines — formulation, evaluation, context recommendation, and a v2.2 similarity engine that reports similarity and confidence separately — over a reference library of 1,479 Scento perfumes. A grounded Gemini critique layer sits on top, with an English and Persian interface and a PNG Passport export.",
    highlights: [
      "Eight deterministic engines, including formulation, similarity, evaluation and context recommendation",
      "Similarity v2.2 reports Similarity and Confidence as separate outputs",
      "1,479 Scento reference perfumes",
      "Grounded Gemini critique layer",
      "English / Persian interface · PNG Passport export",
    ],
    stack: ["Deterministic engines", "Gemini", "1,479-reference library", "EN / FA"],
    badges: [
      { label: "Live demo", tone: "active" },
      { label: "EN / FA", tone: "neutral" },
    ],
    links: [
      { kind: "live", label: "Open live demo", href: "https://perfume-lab.ai.studio/" },
      { kind: "repo", label: "Source on GitHub", href: "https://github.com/MMDDanialy/ScentLabs" },
    ],
    diagram: "perfume",
    cover: "/images/projects/03-perfume-lab.webp",
    plateCaption: "Eight deterministic engines over 1,479 references, with a grounded critique layer.",
    alt: "Schematic: eight numbered engine tiles sit beside a flask and a 1,479-reference library note; a similarity v2.2 panel shows Similarity and Confidence as two separate outputs, feeding a grounded Gemini critique and a PNG Passport export.",
  },
  {
    id: "04",
    slug: "jarvis",
    title: "Jarvis",
    category: "llm",
    kicker: "Personal autonomous AI agent · Local-first desktop app",
    summary:
      "A personal AI agent that lives on the desktop, asks before it acts, and reads back what it changed.",
    description:
      "Jarvis is a local-first autonomous desktop agent built with Electron and Node.js. A Persian and English intent classifier routes requests to 21 tools, an A/B/C HMAC-SHA256 permission engine gates every action, and read-back verification confirms the result. Model backends include Ollama, Gemini, OpenAI and OpenRouter, stored on SQLite with WAL and FTS5.",
    highlights: [
      "21 tools with a Persian / English intent classifier",
      "A / B / C permission engine signed with HMAC-SHA256",
      "Read-back verification after tool actions",
      "382 / 382 offline tests passing",
      "SQLite (WAL, FTS5) · Ollama, Gemini, OpenAI, OpenRouter",
      "Planning Engine chat wiring and Multi-Agent / Router in progress",
    ],
    stack: [
      "Electron 43.1.0",
      "Node.js",
      "JavaScript",
      "SQLite WAL / FTS5",
      "Ollama",
      "Gemini",
      "OpenAI",
      "OpenRouter",
    ],
    badges: [
      { label: "382 / 382 offline tests", tone: "active" },
      { label: "Multi-agent router in progress", tone: "progress" },
    ],
    links: [],
    accessNote: "Local desktop build · no public repository",
    diagram: "jarvis",
    cover: "/images/projects/04-jarvis.webp",
    plateCaption: "Request path — classifier → router → permission gate → execute → read-back.",
    alt: "Schematic: a FA/EN request passes to an intent classifier and a 21-tool router, then through an A/B/C HMAC-SHA256 permission gate to tool execution and read-back verification, with a dashed retry loop returning to execution.",
  },
  {
    id: "05",
    slug: "social-media-data-api",
    title: "Social Media Data API",
    category: "software",
    kicker: "Backend API · Data engineering",
    summary:
      "A Linux-hosted REST API that turns roughly 400,000 rows of social media exports into queryable, filterable endpoints.",
    description:
      "A completed Python and FastAPI backend that ingests social media data through a batched Excel import pipeline into SQLite and serves about 400,000 records over a REST surface: pagination, channel and date filters, search and aggregate statistics, running on Linux.",
    highlights: [
      "About 400,000 social media records served",
      "Batched Excel import pipeline",
      "Pagination, channel and date filters, search, and stats endpoints",
      "Python · FastAPI · SQLite · Linux",
    ],
    stack: ["Python", "FastAPI", "SQLite", "Linux REST"],
    badges: [{ label: "Completed", tone: "active" }],
    links: [],
    accessNote: "Local backend build · no public repository",
    diagram: "socialapi",
    cover: "/images/projects/05-social-api.webp",
    plateCaption: "Batched import → SQLite store → FastAPI query surface on Linux.",
    alt: "Schematic: stacked Excel exports flow through a batched import into a SQLite cylinder holding about 400,000 records, which feeds a FastAPI layer with query, filter and stats endpoints.",
  },
  {
    id: "06",
    slug: "smart-dimension-tool",
    title: "Smart Dimension Tool for Autodesk 3ds Max",
    category: "software",
    kicker: "3D tooling · Geometry automation · v119",
    summary:
      "A ten-thousand-line Python tool that keeps live dimensions bound to geometry inside 3ds Max.",
    description:
      "Smart Dimension (v119) is a roughly 10,034-line Python toolset for Autodesk 3ds Max built on pymxs, qtmax and PySide6/PySide2. Dimensions stay bound to live geometry; the tool measures angles, arcs, areas and volumes, supports undo and redo, and adds heuristic Automatic Dimensions with optional OpenAI or Gemini candidate ranking. The code has been reviewed; live execution inside 3ds Max has not been independently validated.",
    highlights: [
      "About 10,034 lines of Python (v119)",
      "Live geometry binding · rulers · angles, arc, area and volume",
      "Undo / redo · heuristic Automatic Dimensions",
      "Optional OpenAI / Gemini candidate ranking",
      "Code-reviewed; live 3ds Max execution not independently validated",
    ],
    stack: ["Python", "pymxs", "qtmax", "PySide6 / PySide2", "3ds Max", "OpenAI", "Gemini"],
    badges: [
      { label: "Code-reviewed", tone: "neutral" },
      { label: "Live 3ds Max run unverified", tone: "progress" },
    ],
    links: [
      { kind: "repo", label: "Source on GitHub", href: "https://github.com/MMDDanialy/Smart-Dimension" },
    ],
    diagram: "dimension",
    cover: "/images/projects/06-smart-dimension.webp",
    plateCaption: "Live-bound dimensions — rulers, angles, arc, area and volume on a solid.",
    alt: "Schematic: an isometric box carries dimension lines and a ruler scale, beside a list of measurement types: rulers and length, angle and arc, area and volume, undo and redo, and automatic dimensions.",
  },
  {
    id: "07",
    slug: "arduino-smart-greenhouse",
    title: "Arduino Smart Greenhouse",
    category: "embedded",
    kicker: "Hardware IoT prototype · Computer vision",
    summary:
      "A working Arduino greenhouse prototype with a lightweight CNN sketch for spotting yellow leaves.",
    description:
      "A real hardware prototype that reads temperature, humidity, soil moisture and water level, then drives relays and an LCD, with an ESP8266 link for Wi-Fi. Alongside it sits a Python and TensorFlow lightweight CNN architecture for plant and yellow-leaf classification.",
    highlights: [
      "Arduino Uno + ESP8266 Wi-Fi, written in C++",
      "DHT11, soil moisture and ultrasonic sensors · relays · LCD",
      "Python / TensorFlow lightweight CNN architecture for plant and yellow-leaf classification",
      "Build write-up published on Medium",
    ],
    stack: [
      "Arduino Uno",
      "ESP8266",
      "C++",
      "DHT11",
      "Soil moisture",
      "Ultrasonic",
      "Relays",
      "LCD",
      "Python",
      "TensorFlow",
    ],
    badges: [{ label: "Hardware prototype", tone: "active" }],
    links: [
      {
        kind: "repo",
        label: "Source on GitHub",
        href: "https://github.com/MMDDanialy/AI-Smart-Greenhouse",
      },
      {
        kind: "article",
        label: "Read the Medium write-up",
        href: "https://medium.com/@m.daniali100/ai-powered-smart-greenhouse-a-step-towards-the-future-of-agriculture-2d3425528a3e",
      },
    ],
    diagram: "greenhouse",
    cover: "/images/projects/07-smart-greenhouse.webp",
    plateCaption: "Sensor inputs and relay outputs around an Arduino Uno, with the CNN sketch.",
    alt: "Schematic: DHT11, soil moisture and ultrasonic sensors connect into an Arduino Uno, which drives relays, an LCD and an ESP8266 Wi-Fi module; a dashed arrow leads to a TensorFlow lightweight CNN block for plant and yellow-leaf classification.",
  },
  {
    id: "08",
    slug: "hampa",
    title: "Hampa",
    category: "software",
    kicker: "همپا · Interactive graphics · Virtual pet prototype",
    summary:
      "A 2D virtual fox rendered with WebGL shaders — and a Canvas2D fallback so it never goes blank.",
    description:
      "Hampa is an advanced 2D interactive fox virtual pet prototype built with vanilla web technologies. A 28×28 mesh and GLSL shaders drive shader-based eye tracking, paired with a 72×8 tail rig and a Canvas2D fallback. It runs offline-first, was tested with Playwright, and includes an experimental Android WebView and Smali wrapper. The repository is private.",
    highlights: [
      "28×28 mesh with shader-based eye tracking",
      "72×8 tail rig · GLSL shaders",
      "Canvas2D fallback · offline-first",
      "Playwright-tested · experimental Android WebView / Smali wrapper",
    ],
    stack: ["HTML5", "CSS3", "Vanilla JavaScript", "WebGL", "GLSL", "Canvas2D", "Playwright"],
    badges: [
      { label: "Prototype", tone: "neutral" },
      { label: "Private repository", tone: "neutral" },
    ],
    links: [],
    accessNote: "Private repository · source not published",
    diagram: "hampa",
    cover: "/images/projects/08-hampa.webp",
    plateCaption: "28×28 mesh, shader eye tracking, 72×8 tail rig and Canvas2D fallback.",
    alt: "Schematic: a geometric fox head built from a triangular mesh points to a shader eye-tracking label; a curved tail line with eight joints sits beside GLSL shaders and Canvas2D fallback chips.",
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getFigureNumber(slug: string): string | undefined {
  const project = getProject(slug);
  return project ? `Fig. ${project.id}` : undefined;
}

export function projectHref(slug: string): string {
  return `#work/${slug}`;
}
