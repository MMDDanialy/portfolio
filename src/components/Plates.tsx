import type { JSX } from "react";
import type { DiagramId } from "../data/projects";
import { usePrefersReducedMotion } from "../hooks/useUi";

/* ==========================================================================
   Precision Engineering Schematics — 16:10 standardized viewBox (480×300)
   Every label has generous internal box padding and zero line-through-text.
   ========================================================================== */

function ArrowDefs({ id, color = "var(--color-signal)" }: { id: string; color?: string }) {
  return (
    <defs>
      <marker
        id={id}
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="5.5"
        markerHeight="5.5"
        orient="auto-start-reverse"
      >
        <path d="M1 1.2 L8.6 5 L1 8.8 Z" fill={color} />
      </marker>
    </defs>
  );
}

/* ---------------------- 00 · Hero flagship schematic ----------------------- */

/**
 * Real architecture of the flagship research system (Fig. 01) rendered for the
 * hero instrument: teacher → adaptive KD → student → edge target, plus the
 * ongoing self-repair loop. Motion is a studio signal-flow choreography:
 * glowing packets travel the exact pipes, ports flash on arrival, and the KD
 * hub breathes with a soft scan beam + expanding ripples.
 */
export function HeroSchematic() {
  const reduced = usePrefersReducedMotion();
  const id = "arw-hero";
  const packet = (
    <radialGradient id="hero-spark-signal" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#eafffb" stopOpacity="1" />
      <stop offset="34%" stopColor="#5eead4" stopOpacity="0.95" />
      <stop offset="100%" stopColor="#5eead4" stopOpacity="0" />
    </radialGradient>
  );
  const packetAmber = (
    <radialGradient id="hero-spark-amber" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#fff1e8" stopOpacity="1" />
      <stop offset="34%" stopColor="#ff986e" stopOpacity="0.95" />
      <stop offset="100%" stopColor="#ff986e" stopOpacity="0" />
    </radialGradient>
  );

  return (
    <svg
      className="dg dg--hero"
      viewBox="0 0 480 300"
      role="img"
      aria-labelledby="dg-hero-title"
    >
      <title id="dg-hero-title">
        Self-Repairing Learning System: teacher YOLO11x distilled through an adaptive KD
        engine into student YOLO11n, targeting Raspberry Pi 5 edge inference, with a
        self-repair loop in progress.
      </title>
      <defs>
        {packet}
        {packetAmber}
        <linearGradient id="hero-scan" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5eead4" stopOpacity="0" />
          <stop offset="50%" stopColor="#b9fff4" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#5eead4" stopOpacity="0" />
        </linearGradient>
        <clipPath id="hero-kd-clip">
          <rect x="196" y="98" width="92" height="72" rx="8" />
        </clipPath>
      </defs>
      <ArrowDefs id={id} />

      {/* Subtle stage frame */}
      <rect x="6" y="8" width="468" height="284" rx="10" className="dg-thin dg-faint" />

      {/* KD hub ripples (behind boxes) */}
      {!reduced && (
        <g className="dg-hub-ripples" aria-hidden="true">
          <circle cx="242" cy="134" r="44" className="dg-ripple" />
          <circle cx="242" cy="134" r="44" className="dg-ripple dg-ripple--delay" />
        </g>
      )}

      {/* Teacher & Student */}
      <rect x="24" y="34" width="128" height="60" rx="7" className="dg-box-ink" />
      <text x="38" y="54" className="dg-t">
        Teacher
      </text>
      <text x="38" y="77" className="dg-b">
        YOLO11x
      </text>

      <text x="88" y="136" textAnchor="middle" className="dg-t">
        P-DESTRE · PERSON
      </text>

      <rect x="24" y="168" width="128" height="60" rx="7" className="dg-box-ink" />
      <text x="38" y="188" className="dg-t">
        Student
      </text>
      <text x="38" y="211" className="dg-b">
        YOLO11n
      </text>

      {/* Distillation paths: DFL + Feature */}
      <path d="M152 64 L192 114" className="dg-signal" markerEnd={`url(#${id})`} />
      <text x="180" y="74" textAnchor="middle" className="dg-t dg-t-signal">
        DFL
      </text>

      <path d="M152 198 L192 152" className="dg-signal" markerEnd={`url(#${id})`} />
      <text x="192" y="198" textAnchor="middle" className="dg-t dg-t-signal">
        Feature
      </text>

      {/* Adaptive KD Hub */}
      <rect x="196" y="98" width="92" height="72" rx="8" className="dg-box-signal dg-kd-box" />
      {!reduced && (
        <g clipPath="url(#hero-kd-clip)" aria-hidden="true">
          <rect x="186" y="98" width="26" height="72" className="dg-scan" fill="url(#hero-scan)" />
        </g>
      )}
      <text x="242" y="119" textAnchor="middle" className="dg-t dg-t-signal">
        Adaptive
      </text>
      <line x1="212" y1="133" x2="272" y2="133" className="dg-signal dg-signal--hair" />
      <text x="242" y="153" textAnchor="middle" className="dg-b dg-t-signal">
        KD Engine
      </text>

      {/* Fork to detection output & edge target */}
      <path d="M288 134 H316 V73 H336" className="dg-signal" markerEnd={`url(#${id})`} />
      <path d="M316 134 V196 H336" className="dg-signal" markerEnd={`url(#${id})`} />

      <rect x="340" y="42" width="118" height="62" rx="7" className="dg-box-ink" />
      <text x="399" y="64" textAnchor="middle" className="dg-t">
        Detection output
      </text>
      <text x="399" y="86" textAnchor="middle" className="dg-b">
        PERSON
      </text>

      <rect x="340" y="162" width="118" height="80" rx="7" className="dg-box-ink" />
      <text x="399" y="183" textAnchor="middle" className="dg-t">
        Edge target
      </text>
      <text x="399" y="203" textAnchor="middle" className="dg-b">
        Raspberry Pi 5
      </text>
      <text x="399" y="222" textAnchor="middle" className="dg-t">
        single-class
      </text>

      {/* Self-repair feedback loop */}
      <path d="M399 242 V268 H88 V236" className="dg-amber-dash" />
      <path d="M83 241 L88 232 L93 241 Z" className="dg-fill-amber" />
      <text x="248" y="284" textAnchor="middle" className="dg-t dg-t-amber">
        Self-repair loop · in progress
      </text>
      {!reduced && <circle cx="170" cy="281" r="2.6" className="dg-live-dot" aria-hidden="true" />}

      {/* Animated pipe flow (CSS dashes) */}
      <path d="M152 64 L192 114" className="dg-flow" />
      <path d="M152 198 L192 152" className="dg-flow dg-flow--delay" />
      <path d="M288 134 H316 V73 H336" className="dg-flow dg-flow--delay" />
      <path d="M316 134 V196 H336" className="dg-flow" />
      <path d="M399 242 V268 H88 V236" className="dg-flow dg-flow--amber" />

      {/* Port glow rings (behind packets) */}
      <g aria-hidden="true">
        <circle cx="152" cy="64" r="4" className="dg-port" />
        <circle cx="152" cy="198" r="4" className="dg-port dg-port--d1" />
        <circle cx="288" cy="134" r="4" className="dg-port dg-port--d2" />
        <circle cx="336" cy="73" r="4" className="dg-port dg-port--d3" />
        <circle cx="336" cy="196" r="4" className="dg-port dg-port--d3" />
        <circle cx="88" cy="238" r="4" className="dg-port dg-port--amber" />
      </g>

      {!reduced && (
        <g className="dg-packets" aria-hidden="true">
          {/* DFL packet: Teacher → KD */}
          <g>
            <animateMotion
              dur="1.8s"
              begin="0s"
              repeatCount="indefinite"
              keyPoints="0;1"
              keyTimes="0;1"
              calcMode="spline"
              keySplines="0.42 0 0.28 1"
            >
              <mpath href="#hero-path-dfl" />
            </animateMotion>
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              keyTimes="0;0.1;0.8;1"
              dur="1.8s"
              begin="0s"
              repeatCount="indefinite"
            />
            <circle r="10" fill="url(#hero-spark-signal)" />
            <circle r="2.8" fill="#eafffb" />
          </g>

          {/* Feature packet: Student → KD */}
          <g>
            <animateMotion
              dur="1.8s"
              begin="0.9s"
              repeatCount="indefinite"
              keyPoints="0;1"
              keyTimes="0;1"
              calcMode="spline"
              keySplines="0.42 0 0.28 1"
            >
              <mpath href="#hero-path-feature" />
            </animateMotion>
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              keyTimes="0;0.1;0.8;1"
              dur="1.8s"
              begin="0.9s"
              repeatCount="indefinite"
            />
            <circle r="10" fill="url(#hero-spark-signal)" />
            <circle r="2.8" fill="#eafffb" />
          </g>

          {/* KD → Detection output */}
          <g>
            <animateMotion
              dur="1.5s"
              begin="1.8s"
              repeatCount="indefinite"
              keyPoints="0;1"
              keyTimes="0;1"
              calcMode="spline"
              keySplines="0.4 0 0.3 1"
            >
              <mpath href="#hero-path-detect" />
            </animateMotion>
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              keyTimes="0;0.1;0.82;1"
              dur="1.5s"
              begin="1.8s"
              repeatCount="indefinite"
            />
            <circle r="10" fill="url(#hero-spark-signal)" />
            <circle r="2.8" fill="#eafffb" />
          </g>

          {/* KD → Edge target */}
          <g>
            <animateMotion
              dur="1.5s"
              begin="1.8s"
              repeatCount="indefinite"
              keyPoints="0;1"
              keyTimes="0;1"
              calcMode="spline"
              keySplines="0.4 0 0.3 1"
            >
              <mpath href="#hero-path-edge" />
            </animateMotion>
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              keyTimes="0;0.1;0.82;1"
              dur="1.5s"
              begin="1.8s"
              repeatCount="indefinite"
            />
            <circle r="10" fill="url(#hero-spark-signal)" />
            <circle r="2.8" fill="#eafffb" />
          </g>

          {/* Self-repair packet: Edge → Student */}
          <g>
            <animateMotion
              dur="3.2s"
              begin="2.6s"
              repeatCount="indefinite"
              keyPoints="0;1"
              keyTimes="0;1"
              calcMode="spline"
              keySplines="0.45 0 0.35 1"
            >
              <mpath href="#hero-path-loop" />
            </animateMotion>
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              keyTimes="0;0.08;0.86;1"
              dur="3.2s"
              begin="2.6s"
              repeatCount="indefinite"
            />
            <circle r="11" fill="url(#hero-spark-amber)" />
            <circle r="3" fill="#fff1e8" />
          </g>
        </g>
      )}

      {/* Hidden geometry used as exact motion paths */}
      <defs>
        <path id="hero-path-dfl" d="M152 64 L192 114" />
        <path id="hero-path-feature" d="M152 198 L192 152" />
        <path id="hero-path-detect" d="M288 134 H316 V73 H336" />
        <path id="hero-path-edge" d="M316 134 V196 H336" />
        <path id="hero-path-loop" d="M399 242 V268 H88 V236" />
      </defs>
    </svg>
  );
}

/* ------------------------- 01 · Knowledge distillation ---------------------- */

function Distill() {
  const id = "arw-distill";
  return (
    <svg className="dg" viewBox="0 0 480 300" aria-hidden="true">
      <ArrowDefs id={id} />

      {/* Teacher & Student */}
      <rect x="24" y="34" width="128" height="60" rx="6" className="dg-box-ink" />
      <text x="38" y="54" className="dg-t">
        Teacher
      </text>
      <text x="38" y="76" className="dg-b">
        YOLO11x
      </text>

      <text x="88" y="136" textAnchor="middle" className="dg-t">
        P-DESTRE · PERSON
      </text>

      <rect x="24" y="168" width="128" height="60" rx="6" className="dg-box-ink" />
      <text x="38" y="188" className="dg-t">
        Student
      </text>
      <text x="38" y="210" className="dg-b">
        YOLO11n
      </text>

      {/* Distillation arrows with clear label offsets */}
      <path d="M152 64 L198 112" className="dg-signal" markerEnd={`url(#${id})`} />
      <text x="184" y="76" textAnchor="middle" className="dg-t dg-t-signal">
        DFL
      </text>

      <path d="M152 198 L198 152" className="dg-signal" markerEnd={`url(#${id})`} />
      <text x="188" y="196" textAnchor="middle" className="dg-t dg-t-signal">
        Feature
      </text>

      {/* Adaptive KD Hub */}
      <rect x="202" y="96" width="92" height="72" rx="6" className="dg-box-signal" />
      <text x="248" y="118" textAnchor="middle" className="dg-t dg-t-signal">
        Adaptive
      </text>
      <line x1="218" y1="132" x2="278" y2="132" className="dg-signal dg-signal--hair" />
      <text x="248" y="152" textAnchor="middle" className="dg-b dg-t-signal">
        KD Engine
      </text>

      {/* Clean fork to Output & Edge Target */}
      <path d="M294 132 H316 V74 H334" className="dg-signal" markerEnd={`url(#${id})`} />
      <path d="M316 132 V198 H334" className="dg-signal" markerEnd={`url(#${id})`} />

      <rect x="338" y="44" width="118" height="60" rx="6" className="dg-box-ink" />
      <text x="397" y="65" textAnchor="middle" className="dg-t">
        Detection output
      </text>
      <text x="397" y="86" textAnchor="middle" className="dg-b">
        PERSON
      </text>

      <rect x="338" y="162" width="118" height="74" rx="6" className="dg-box-ink" />
      <text x="397" y="182" textAnchor="middle" className="dg-t">
        Edge target
      </text>
      <text x="397" y="202" textAnchor="middle" className="dg-b">
        Raspberry Pi 5
      </text>
      <text x="397" y="220" textAnchor="middle" className="dg-t">
        single-class
      </text>

      {/* Self-repair feedback loop */}
      <path d="M397 236 V266 H88 V234" className="dg-amber-dash" />
      <path d="M83 239 L88 230 L93 239 Z" className="dg-fill-amber" />
      <text x="244" y="284" textAnchor="middle" className="dg-t dg-t-amber">
        Self-repair loop · in progress
      </text>
    </svg>
  );
}

/* ------------------------------- 02 · DADBĀN -------------------------------- */

function Dadban() {
  const id = "arw-dadban";
  const checks = Array.from({ length: 6 }, (_, i) => 24 + i * 74);
  return (
    <svg className="dg" viewBox="0 0 480 300" aria-hidden="true">
      <ArrowDefs id={id} />

      {/* 1. Contract PDF */}
      <rect x="24" y="34" width="56" height="68" rx="4" className="dg-box-ink" />
      <path d="M64 34 L80 50 M80 50 V102 H64" className="dg-line" />
      <path d="M35 60 H65 M35 73 H65 M35 86 H55" className="dg-thin" />
      <text x="52" y="122" textAnchor="middle" className="dg-t dg-t-ink">
        PDF contract
      </text>

      <path d="M88 68 H118" className="dg-signal" markerEnd={`url(#${id})`} />

      {/* 2. Four stacked layers */}
      <rect x="144" y="28" width="90" height="48" rx="4" className="dg-thin dg-faint" />
      <rect x="136" y="34" width="90" height="48" rx="4" className="dg-box" />
      <rect x="128" y="40" width="90" height="48" rx="4" className="dg-box" />
      <rect x="120" y="46" width="90" height="48" rx="4" className="dg-box-ink" />
      <rect x="120" y="46" width="90" height="9" rx="2" className="dg-fill-signal" />
      <path d="M132 70 H192 M132 81 H174" className="dg-thin" />
      <text x="168" y="122" textAnchor="middle" className="dg-t dg-t-ink">
        4-layer analysis
      </text>

      <path d="M218 68 H248" className="dg-signal" markerEnd={`url(#${id})`} />

      {/* 3. Legal RAG cylinder */}
      <path d="M262 46 V90 A24 9 0 0 0 310 90 V46" className="dg-box-ink" />
      <ellipse cx="286" cy="46" rx="24" ry="9" className="dg-box-ink" />
      <path d="M262 66 A24 9 0 0 0 310 66 M262 80 A24 9 0 0 0 310 80" className="dg-thin" />
      <circle cx="286" cy="46" r="3.2" className="dg-fill-signal" />
      <text x="286" y="122" textAnchor="middle" className="dg-t dg-t-ink">
        Legal RAG
      </text>

      <path d="M318 68 H348" className="dg-signal" markerEnd={`url(#${id})`} />

      {/* 4. Cited answer */}
      <rect x="354" y="32" width="102" height="72" rx="6" className="dg-box-ink" />
      {[50, 68, 86].map((y) => (
        <g key={y}>
          <path
            d={`M368 ${y} l4 4 l8 -9`}
            className="dg-signal"
            strokeWidth="1.6"
            fill="none"
          />
          <path d={`M388 ${y} H440`} className="dg-thin" />
        </g>
      ))}
      <text x="405" y="122" textAnchor="middle" className="dg-t dg-t-ink">
        Cited answer
      </text>

      {/* Clean connector BELOW the "Cited answer" label */}
      <path d="M405 134 V156 H24" className="dg-thin dg-dash" />

      {/* Verification band — clean separated index + checkmark */}
      <text x="24" y="176" className="dg-t dg-t-ink">
        Citation verification · 6 dimensions
      </text>
      {checks.map((x, i) => (
        <g key={x}>
          <rect x={x} y="188" width="64" height="36" rx="5" className="dg-box" />
          <text
            x={x + 12}
            y="206"
            dominantBaseline="central"
            className="dg-t dg-t-faint"
          >
            0{i + 1}
          </text>
          <path
            d={`M${x + 36} 207 l5 5 l10 -11`}
            className="dg-signal"
            strokeWidth="1.7"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}

      {/* Bottom evaluation & RBAC row */}
      <rect x="24" y="242" width="218" height="34" rx="6" className="dg-box-ink" />
      <text
        x="133"
        y="259"
        dominantBaseline="central"
        textAnchor="middle"
        className="dg-t dg-t-ink"
      >
        7-dim evaluation engine
      </text>

      <rect x="254" y="242" width="84" height="34" rx="6" className="dg-box-ink" />
      <text
        x="296"
        y="259"
        dominantBaseline="central"
        textAnchor="middle"
        className="dg-t dg-t-ink"
      >
        RBAC
      </text>

      <text
        x="456"
        y="259"
        dominantBaseline="central"
        textAnchor="end"
        className="dg-t"
      >
        Persian · RTL
      </text>
    </svg>
  );
}

/* --------------------------- 03 · Virtual Perfume Lab ----------------------- */

function Perfume() {
  const id = "arw-perfume";
  const tiles = Array.from({ length: 8 }, (_, i) => ({
    n: `0${i + 1}`,
    x: 24 + (i % 4) * 52,
    y: 34 + Math.floor(i / 4) * 38,
  }));
  return (
    <svg className="dg" viewBox="0 0 480 300" aria-hidden="true">
      <ArrowDefs id={id} />

      {/* 8 deterministic engines */}
      {tiles.map((t) => (
        <g key={t.n}>
          <rect x={t.x} y={t.y} width="46" height="32" rx="5" className="dg-box-ink" />
          <text
            x={t.x + 23}
            y={t.y + 16}
            dominantBaseline="central"
            textAnchor="middle"
            className="dg-num-sm"
          >
            {t.n}
          </text>
        </g>
      ))}
      <text x="125" y="124" textAnchor="middle" className="dg-t dg-t-ink">
        8 deterministic engines
      </text>

      <path d="M230 70 H256" className="dg-signal" markerEnd={`url(#${id})`} />

      {/* Chemistry flask */}
      <path
        d="M276 42 H296 V64 L318 106 V126 Q318 132 312 132 H260 Q254 132 254 126 V106 L276 64 Z"
        className="dg-box-ink"
      />
      <path
        d="M265 92 H307 L314 108 V125 Q314 128 311 128 H261 Q258 128 258 125 V108 Z"
        className="dg-liquid"
      />
      <circle cx="276" cy="114" r="2.2" className="dg-fill-signal" />
      <circle cx="292" cy="102" r="1.7" className="dg-fill-signal" />
      <circle cx="286" cy="121" r="1.5" className="dg-fill-signal" />
      <line x1="271" y1="41" x2="301" y2="41" className="dg-line" strokeWidth="1.8" />

      {/* Clean label badge BELOW flask, with ZERO lines passing through it */}
      <text x="286" y="152" textAnchor="middle" className="dg-t dg-t-ink">
        1,479 Scento refs
      </text>
      <text x="286" y="166" textAnchor="middle" className="dg-t">
        reference library
      </text>

      {/* Similarity v2.2 panel — generous width for Similarity & Confidence */}
      <path d="M322 92 H344" className="dg-signal" markerEnd={`url(#${id})`} />
      <rect x="348" y="32" width="110" height="118" rx="6" className="dg-box-signal" />
      <text x="403" y="52" textAnchor="middle" className="dg-t dg-t-signal">
        Similarity v2.2
      </text>
      <rect x="358" y="66" width="90" height="28" rx="4" className="dg-box-ink" />
      <text
        x="403"
        y="80"
        dominantBaseline="central"
        textAnchor="middle"
        className="dg-t dg-t-ink"
      >
        Similarity
      </text>
      <rect x="358" y="104" width="90" height="28" rx="4" className="dg-box-ink" />
      <text
        x="403"
        y="118"
        dominantBaseline="central"
        textAnchor="middle"
        className="dg-t dg-t-ink"
      >
        Confidence
      </text>

      {/* Output distribution bus — cleanly routed BELOW text at y=194 */}
      <path d="M286 176 V194 M124 194 H422" className="dg-line" />
      <path d="M124 194 V224" className="dg-signal" markerEnd={`url(#${id})`} />
      <path d="M306 194 V224" className="dg-signal" markerEnd={`url(#${id})`} />
      <path d="M422 194 V224" className="dg-signal" markerEnd={`url(#${id})`} />

      <rect x="24" y="230" width="200" height="36" rx="6" className="dg-box-signal" />
      <text
        x="124"
        y="248"
        dominantBaseline="central"
        textAnchor="middle"
        className="dg-t dg-t-ink"
      >
        Grounded Gemini critique
      </text>

      <rect x="238" y="230" width="136" height="36" rx="6" className="dg-box-ink" />
      <text
        x="306"
        y="248"
        dominantBaseline="central"
        textAnchor="middle"
        className="dg-t dg-t-ink"
      >
        PNG passport
      </text>

      <rect x="388" y="230" width="70" height="36" rx="6" className="dg-box-ink" />
      <text
        x="423"
        y="248"
        dominantBaseline="central"
        textAnchor="middle"
        className="dg-t dg-t-ink"
      >
        EN / FA
      </text>
    </svg>
  );
}

/* -------------------------------- 04 · Jarvis ------------------------------- */

function Jarvis() {
  const id = "arw-jarvis";
  return (
    <svg className="dg" viewBox="0 0 480 300" aria-hidden="true">
      <ArrowDefs id={id} />

      {/* Top request pipeline */}
      <rect x="24" y="26" width="122" height="34" rx="6" className="dg-box-ink" />
      <text x="85" y="43" dominantBaseline="central" textAnchor="middle" className="dg-t dg-t-ink">
        Request · FA / EN
      </text>
      <path d="M146 43 H166" className="dg-signal" markerEnd={`url(#${id})`} />

      <rect x="170" y="26" width="126" height="34" rx="6" className="dg-box-ink" />
      <text x="233" y="43" dominantBaseline="central" textAnchor="middle" className="dg-t dg-t-ink">
        Intent classifier
      </text>
      <path d="M296 43 H316" className="dg-signal" markerEnd={`url(#${id})`} />

      <rect x="320" y="26" width="136" height="34" rx="6" className="dg-box-ink" />
      <text x="388" y="43" dominantBaseline="central" textAnchor="middle" className="dg-t dg-t-ink">
        Router · 21 tools
      </text>
      <path d="M388 60 V86" className="dg-signal" markerEnd={`url(#${id})`} />

      {/* Permission gate — widened so HMAC-SHA256 has generous padding */}
      <rect x="292" y="90" width="164" height="54" rx="6" className="dg-box-signal" />
      <text x="374" y="110" textAnchor="middle" className="dg-b dg-t-signal">
        PERMISSION GATE
      </text>
      <text x="374" y="128" textAnchor="middle" className="dg-t dg-t-tight">
        A / B / C · HMAC-SHA256
      </text>
      <path d="M292 117 H268" className="dg-signal" markerEnd={`url(#${id})`} />

      {/* Execute tool */}
      <rect x="128" y="90" width="136" height="54" rx="6" className="dg-box-ink" />
      <text x="196" y="117" dominantBaseline="central" textAnchor="middle" className="dg-b">
        EXECUTE TOOL
      </text>
      <path d="M196 144 V172" className="dg-signal" markerEnd={`url(#${id})`} />

      {/* Read-back verify */}
      <rect x="128" y="176" width="164" height="50" rx="6" className="dg-box-ink" />
      <text x="210" y="196" textAnchor="middle" className="dg-b">
        READ-BACK VERIFY
      </text>
      <text x="210" y="213" textAnchor="middle" className="dg-t">
        confirm state
      </text>

      {/* Retry loop */}
      <path d="M128 201 H84 V117 H124" className="dg-signal-dash" markerEnd={`url(#${id})`} />
      <text x="72" y="159" textAnchor="middle" className="dg-t" transform="rotate(-90 72 159)">
        retry
      </text>

      {/* Report + SQLite WAL */}
      <path d="M292 201 H322" className="dg-signal" markerEnd={`url(#${id})`} />
      <rect x="326" y="185" width="130" height="32" rx="6" className="dg-box-ink" />
      <text x="391" y="201" dominantBaseline="central" textAnchor="middle" className="dg-t dg-t-ink">
        Report
      </text>

      <rect x="326" y="154" width="130" height="24" rx="5" className="dg-box dg-faint" />
      <text x="391" y="166" dominantBaseline="central" textAnchor="middle" className="dg-t">
        SQLite WAL / FTS5
      </text>

      {/* Footer telemetry */}
      <line x1="24" y1="248" x2="456" y2="248" className="dg-thin" />
      <text x="24" y="274" className="dg-t">
        Ollama · Gemini · OpenAI · OpenRouter
      </text>
      <text x="456" y="274" textAnchor="end" className="dg-t dg-t-green">
        382 / 382 offline tests
      </text>
    </svg>
  );
}

/* --------------------------- 05 · Social Media Data API --------------------- */

function SocialApi() {
  const id = "arw-socialapi";
  return (
    <svg className="dg" viewBox="0 0 480 300" aria-hidden="true">
      <ArrowDefs id={id} />

      {/* Excel export sheets */}
      <rect x="44" y="34" width="70" height="86" rx="4" className="dg-box dg-faint" />
      <rect x="36" y="42" width="70" height="86" rx="4" className="dg-box" />
      <rect x="28" y="50" width="70" height="86" rx="4" className="dg-box-ink" />
      <rect x="28" y="50" width="70" height="12" rx="2" className="dg-fill-signal" />
      <path d="M51 62 V136 M75 62 V136 M28 86 H98 M28 104 H98 M28 120 H98" className="dg-thin" />
      <text x="63" y="158" textAnchor="middle" className="dg-t dg-t-ink">
        Excel exports
      </text>
      <text x="63" y="173" textAnchor="middle" className="dg-t">
        batched import
      </text>

      <path d="M108 94 H168" className="dg-signal" markerEnd={`url(#${id})`} />
      <text x="138" y="82" textAnchor="middle" className="dg-t dg-t-signal">
        batch
      </text>

      {/* SQLite cylinder */}
      <path d="M174 60 V126 A42 12 0 0 0 258 126 V60" className="dg-box-ink" />
      <ellipse cx="216" cy="60" rx="42" ry="12" className="dg-box-signal" />
      <circle cx="216" cy="60" r="3.4" className="dg-fill-signal" />
      <path d="M174 82 A42 12 0 0 0 258 82 M174 104 A42 12 0 0 0 258 104" className="dg-thin" />
      <text x="216" y="172" textAnchor="middle" className="dg-num">
        ~400,000
      </text>
      <text x="216" y="190" textAnchor="middle" className="dg-t">
        SQLite records
      </text>

      <path d="M262 94 H308" className="dg-signal" markerEnd={`url(#${id})`} />
      <text x="285" y="82" textAnchor="middle" className="dg-t dg-t-signal">
        FastAPI
      </text>

      {/* REST endpoints */}
      <text x="456" y="42" textAnchor="end" className="dg-t dg-t-ink">
        REST endpoints
      </text>
      {["Records · pages", "Channel · date", "Search · stats"].map((label, i) => (
        <g key={label}>
          <rect x="314" y={54 + i * 34} width="142" height="28" rx="5" className="dg-box-ink" />
          <rect x="314" y={54 + i * 34} width="4" height="28" rx="1" className="dg-fill-signal" />
          <text x="330" y={68 + i * 34} dominantBaseline="central" className="dg-t dg-t-ink">
            {label}
          </text>
        </g>
      ))}

      <line x1="24" y1="224" x2="456" y2="224" className="dg-thin" />
      <text x="24" y="250" className="dg-t dg-t-ink">
        Linux server · REST API
      </text>
      <text x="456" y="250" textAnchor="end" className="dg-t">
        Python · FastAPI · SQLite
      </text>
      <text x="24" y="272" className="dg-t dg-t-green">
        Completed build
      </text>
    </svg>
  );
}

/* ---------------------------- 06 · Smart Dimension -------------------------- */

function Dimension() {
  const id = "arw-dimension";
  const majors = [72, 102, 132, 162, 192];
  const minors = [87, 117, 147, 177];
  return (
    <svg className="dg" viewBox="0 0 480 300" aria-hidden="true">
      <ArrowDefs id={id} />

      {/* 3D solid */}
      <path d="M72 96 L114 58 H234 L192 96 Z" className="dg-box-ink" />
      <path d="M192 96 L234 58 V142 L192 180 Z" className="dg-box" />
      <rect x="72" y="96" width="120" height="84" className="dg-box-ink" />
      <path d="M72 180 L114 142 H234 M114 142 V58" className="dg-thin dg-dash" />

      {/* Dimension: width */}
      <path d="M72 48 V94 M192 48 V94" className="dg-thin dg-dash" />
      <path d="M72 40 H192" className="dg-signal" markerStart={`url(#${id})`} markerEnd={`url(#${id})`} />
      <path d="M72 34 V46 M192 34 V46" className="dg-signal" />
      <text x="132" y="26" textAnchor="middle" className="dg-t dg-t-signal">
        d1 · length
      </text>

      {/* Dimension: height */}
      <path d="M46 96 H72 M46 180 H72" className="dg-thin dg-dash" />
      <path d="M44 96 V180" className="dg-signal" markerStart={`url(#${id})`} markerEnd={`url(#${id})`} />
      <path d="M38 96 H50 M38 180 H50" className="dg-signal" />
      <text x="32" y="138" textAnchor="end" dominantBaseline="central" className="dg-t dg-t-signal">
        d2
      </text>

      {/* Live snap nodes */}
      <circle cx="192" cy="96" r="3.6" className="dg-fill-signal" />
      <circle cx="192" cy="180" r="3.6" className="dg-fill-signal" />
      <path d="M192 96 L208 82" className="dg-signal-dash" markerEnd={`url(#${id})`} />

      {/* Ruler */}
      <line x1="72" y1="208" x2="192" y2="208" className="dg-line" />
      {majors.map((x) => (
        <line key={x} x1={x} y1="208" x2={x} y2="198" className="dg-line" />
      ))}
      {minors.map((x) => (
        <line key={x} x1={x} y1="208" x2={x} y2="202" className="dg-thin" />
      ))}
      <text x="132" y="228" textAnchor="middle" className="dg-t">
        live geometry binding
      </text>

      {/* Right panel */}
      <text x="276" y="42" className="dg-t dg-t-ink">
        Measurements
      </text>
      {["Rulers · length", "Angles · arc", "Area · volume"].map((label, i) => (
        <g key={label}>
          <rect x="276" y={54 + i * 32} width="180" height="26" rx="5" className="dg-box-ink" />
          <rect x="276" y={54 + i * 32} width="4" height="26" rx="1" className="dg-fill-signal" />
          <text x="292" y={67 + i * 32} dominantBaseline="central" className="dg-t dg-t-ink">
            {label}
          </text>
        </g>
      ))}

      <rect x="276" y="156" width="64" height="28" rx="5" className="dg-box" />
      <text x="308" y="170" dominantBaseline="central" textAnchor="middle" className="dg-t">
        Undo
      </text>
      <rect x="348" y="156" width="64" height="28" rx="5" className="dg-box" />
      <text x="380" y="170" dominantBaseline="central" textAnchor="middle" className="dg-t">
        Redo
      </text>
      <text x="456" y="170" dominantBaseline="central" textAnchor="end" className="dg-t">
        v119
      </text>

      <rect x="276" y="198" width="180" height="30" rx="6" className="dg-box-signal" />
      <text x="366" y="213" dominantBaseline="central" textAnchor="middle" className="dg-t dg-t-ink">
        Automatic dimensions
      </text>
      <text x="276" y="246" className="dg-t">
        heuristic + optional
      </text>
      <text x="276" y="260" className="dg-t">
        OpenAI / Gemini ranking
      </text>

      <text x="24" y="276" className="dg-t">
        Python · pymxs · qtmax · PySide
      </text>
    </svg>
  );
}

/* -------------------------- 07 · Arduino Smart Greenhouse ------------------- */

function Greenhouse() {
  const id = "arw-greenhouse";
  const pins = Array.from({ length: 8 }, (_, i) => 198 + i * 11.5);
  return (
    <svg className="dg" viewBox="0 0 480 300" aria-hidden="true">
      <ArrowDefs id={id} />

      {/* Left sensors — widened to 136px so labels never touch borders */}
      {["DHT11 · TEMP / HUM", "SOIL MOISTURE", "ULTRASONIC"].map((label, i) => (
        <g key={label}>
          <rect x="20" y={32 + i * 44} width="136" height="30" rx="5" className="dg-box-ink" />
          <text
            x="88"
            y={47 + i * 44}
            dominantBaseline="central"
            textAnchor="middle"
            className="dg-t dg-t-ink"
          >
            {label}
          </text>
          <circle cx="156" cy={47 + i * 44} r="2.6" className="dg-fill-signal" />
        </g>
      ))}

      {/* Sensor wiring */}
      <path d="M159 47 H176 V118 H184" className="dg-signal" markerEnd={`url(#${id})`} />
      <path d="M159 91 H171 V134 H184" className="dg-signal" markerEnd={`url(#${id})`} />
      <path d="M159 135 H166 V150 H184" className="dg-signal" markerEnd={`url(#${id})`} />

      {/* Right actuators — widened to 136px */}
      {["RELAYS · PUMP / FAN", "LCD DISPLAY", "ESP8266 · WI-FI"].map((label, i) => (
        <g key={label}>
          <rect x="324" y={32 + i * 44} width="136" height="30" rx="5" className="dg-box-ink" />
          <text
            x="392"
            y={47 + i * 44}
            dominantBaseline="central"
            textAnchor="middle"
            className="dg-t dg-t-ink"
          >
            {label}
          </text>
          <circle cx="324" cy={47 + i * 44} r="2.6" className="dg-fill-signal" />
        </g>
      ))}

      {/* Actuator wiring */}
      <path d="M296 118 H312 V47 H321" className="dg-signal" markerEnd={`url(#${id})`} />
      <path d="M296 134 H307 V91 H321" className="dg-signal" markerEnd={`url(#${id})`} />
      <path d="M296 150 H315 V135 H321" className="dg-signal" markerEnd={`url(#${id})`} />

      {/* Arduino UNO */}
      <rect x="188" y="100" width="106" height="68" rx="6" className="dg-box-ink" />
      <rect x="182" y="120" width="10" height="26" rx="2" className="dg-box" />
      {pins.map((x) => (
        <g key={x}>
          <line x1={x} y1="93" x2={x} y2="100" className="dg-line" />
          <line x1={x} y1="168" x2={x} y2="175" className="dg-line" />
        </g>
      ))}
      <text x="242" y="130" textAnchor="middle" className="dg-b">
        ARDUINO
      </text>
      <text x="242" y="147" textAnchor="middle" className="dg-t">
        UNO
      </text>
      <circle cx="280" cy="112" r="3" className="dg-fill-signal" />

      {/* Lightweight CNN */}
      <path d="M240 175 V208" className="dg-signal-dash" markerEnd={`url(#${id})`} />
      <rect x="96" y="212" width="288" height="54" rx="6" className="dg-box-signal dg-dash-box" />
      <text x="240" y="233" textAnchor="middle" className="dg-b">
        TENSORFLOW · LIGHTWEIGHT CNN
      </text>
      <text x="240" y="252" textAnchor="middle" className="dg-t">
        plant / yellow-leaf classification
      </text>
    </svg>
  );
}

/* -------------------------------- 08 · Hampa -------------------------------- */

function Hampa() {
  const id = "arw-hampa";
  const tailJoints: Array<[number, number]> = [
    [256, 138],
    [280, 160],
    [308, 173],
    [338, 177],
    [368, 173],
    [396, 165],
    [422, 157],
    [448, 152],
  ];
  return (
    <svg className="dg" viewBox="0 0 480 300" aria-hidden="true">
      <ArrowDefs id={id} />

      {/* Fox ears */}
      <polygon points="78,100 94,40 134,86" className="dg-box-ink" />
      <polygon points="190,100 174,40 134,86" className="dg-box-ink" />
      <polygon points="89,90 97,60 118,84" className="dg-fill-soft" />
      <polygon points="179,90 171,60 150,84" className="dg-fill-soft" />

      {/* Fox head + mesh */}
      <polygon
        points="78,94 134,62 190,94 174,186 134,212 94,186"
        className="dg-box-ink"
      />
      <polygon points="110,130 158,130 134,172" className="dg-fill-soft" />
      <path
        d="M134 62 L110 130 M134 62 L158 130 M78 94 L110 130 M190 94 L158 130 M110 130 L134 172 M158 130 L134 172 M110 130 L158 130 M94 186 L110 130 M174 186 L158 130 M134 172 L134 212 M134 62 V172"
        className="dg-mesh"
      />
      <circle cx="111.5" cy="130" r="5.2" className="dg-fill-ink" />
      <circle cx="159.5" cy="130" r="5.2" className="dg-fill-ink" />
      <circle cx="113.5" cy="128.2" r="1.5" className="dg-fill-paper" />
      <circle cx="161.5" cy="128.2" r="1.5" className="dg-fill-paper" />
      <polygon points="128,171 140,171 134,181" className="dg-fill-ink" />

      <text x="134" y="238" textAnchor="middle" className="dg-t dg-t-ink">
        28 × 28 mesh
      </text>
      <text x="134" y="254" textAnchor="middle" className="dg-t">
        webgl · glsl
      </text>

      {/* Eye tracking callout */}
      <path d="M168 130 H224 V68 H246" className="dg-signal-dash" markerEnd={`url(#${id})`} />
      <rect x="250" y="40" width="206" height="56" rx="6" className="dg-box-signal" />
      <path d="M266 68 Q284 52 302 68 Q284 84 266 68 Z" className="dg-box-ink" />
      <circle cx="286" cy="68" r="6" className="dg-fill-signal" />
      <circle cx="288" cy="68" r="2.8" className="dg-fill-ink" />
      <text x="318" y="63" className="dg-b">
        SHADER EYE
      </text>
      <text x="318" y="79" className="dg-t dg-t-ink">
        TRACKING
      </text>

      {/* Tail rig */}
      <path
        d="M256 138 C306 188 370 184 448 152"
        className="dg-signal"
        strokeWidth="1.5"
        fill="none"
      />
      {tailJoints.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x - 3} y={y - 3} width="6" height="6" rx="1" className="dg-joint" />
      ))}
      <text x="256" y="206" className="dg-t dg-t-ink">
        72 × 8 tail rig
      </text>

      {/* Fallback chips */}
      <rect x="250" y="222" width="96" height="30" rx="6" className="dg-box-ink" />
      <text x="298" y="237" dominantBaseline="central" textAnchor="middle" className="dg-t dg-t-ink">
        GLSL
      </text>
      <rect x="356" y="222" width="100" height="30" rx="6" className="dg-box-ink" />
      <text x="406" y="237" dominantBaseline="central" textAnchor="middle" className="dg-t dg-t-ink">
        CANVAS2D
      </text>
      <text x="250" y="272" className="dg-t">
        fallback · offline-first
      </text>
    </svg>
  );
}

/* --------------------------------- Wrapper ---------------------------------- */

const DIAGRAMS: Record<DiagramId, () => JSX.Element> = {
  distill: Distill,
  dadban: Dadban,
  perfume: Perfume,
  jarvis: Jarvis,
  socialapi: SocialApi,
  dimension: Dimension,
  greenhouse: Greenhouse,
  hampa: Hampa,
};

export function Diagram({ id }: { id: DiagramId }) {
  const Component = DIAGRAMS[id];
  return <Component />;
}
