/**
 * Studio-grade calm ambient backdrop:
 * 1. Softly feathered, ultra-slow breathing color auras in #5EEAD4 (teal) & #B83B0A (copper)
 * 2. Whisper-quiet flowing architectural silk-wave contours (SVG)
 * 3. Radial-masked precision micro-dot matrix
 * 4. Subtle optical film grain to eliminate 8-bit gradient banding
 */
export function AmbientBackdrop() {
  return (
    <div className="ambient-backdrop" aria-hidden="true">
      {/* Layer 1: Softly feathered ambient color auras (#5EEAD4 & #B83B0A) */}
      <div className="ambient-aura ambient-aura--teal-1" />
      <div className="ambient-aura ambient-aura--copper-1" />
      <div className="ambient-aura ambient-aura--teal-2" />
      <div className="ambient-aura ambient-aura--copper-2" />

      {/* Layer 2: Ultra-mellow flowing architectural silk-wave pattern */}
      <svg
        className="ambient-waves"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="ambient-wave-grad-a" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--wave-teal)" stopOpacity="0" />
            <stop offset="28%" stopColor="var(--wave-teal)" stopOpacity="0.9" />
            <stop offset="68%" stopColor="#B83B0A" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#B83B0A" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ambient-wave-grad-b" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#B83B0A" stopOpacity="0" />
            <stop offset="32%" stopColor="#B83B0A" stopOpacity="0.7" />
            <stop offset="72%" stopColor="var(--wave-teal)" stopOpacity="0.85" />
            <stop offset="100%" stopColor="var(--wave-teal)" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g className="ambient-waves__group" strokeWidth="1.05" strokeLinecap="round">
          <path
            d="M -120 155 C 240 65, 520 265, 860 175 C 1120 105, 1310 195, 1560 130"
            stroke="url(#ambient-wave-grad-a)"
          />
          <path
            d="M -120 225 C 270 135, 560 325, 895 230 C 1150 155, 1330 250, 1560 185"
            stroke="url(#ambient-wave-grad-a)"
            opacity="0.78"
          />
          <path
            d="M -120 305 C 300 220, 610 385, 930 295 C 1185 225, 1355 310, 1560 250"
            stroke="url(#ambient-wave-grad-a)"
            opacity="0.58"
          />
          <path
            d="M -120 535 C 210 620, 490 435, 825 530 C 1110 610, 1310 515, 1560 575"
            stroke="url(#ambient-wave-grad-b)"
            opacity="0.75"
          />
          <path
            d="M -120 610 C 245 695, 535 510, 865 605 C 1145 685, 1335 585, 1560 650"
            stroke="url(#ambient-wave-grad-b)"
            opacity="0.62"
          />
          <path
            d="M -120 690 C 285 770, 580 590, 910 680 C 1180 755, 1365 660, 1560 725"
            stroke="url(#ambient-wave-grad-b)"
            opacity="0.45"
          />
        </g>
      </svg>

      {/* Layer 3: Radial-masked architectural micro-dot matrix */}
      <div className="ambient-dots" />

      {/* Layer 4: Ultra-subtle optical film grain (prevents gradient banding) */}
      <div className="ambient-grain" />
    </div>
  );
}
