import { useCallback, useEffect, useId, useRef, useState } from "react";
import { cx } from "../lib/classNames";
import { MoonIcon, SunIcon } from "./Icons";

export type ThemeMode = "light" | "dark";

interface ThemeDropletProps {
  theme: ThemeMode;
  onChange: (next: ThemeMode) => void;
  labels: {
    groupLabel: string;
    light: string;
    dark: string;
  };
}

/**
 * Unified waterdrop notch geometry inspired by edge-to-edge camera notches.
 * One continuous C1-smooth outline (no detached segments) that welds cleanly
 * into the right viewport edge and morphs into an elongated liquid-glass capsule.
 */
const DROPLET_H = 92;
const REST_W = 62;
const OPEN_W = 220;
const BULB_CX = 36;
const BULB_CY = 46;
const ARC_K = 16.57; // 0.55228 * 30px bulb radius

function buildDropletPaths(w: number) {
  const shoulder = Math.min(54, Math.max(26, w - BULB_CX));
  const shoulderEnd = w - shoulder;
  const c2x = w - shoulder * 0.48;

  const open = [
    `M ${w} 0`,
    `C ${w} 9.5 ${c2x} 16 ${shoulderEnd} 16`,
    `L ${BULB_CX} 16`,
    `C ${BULB_CX - ARC_K} 16 6 ${BULB_CY - ARC_K} 6 ${BULB_CY}`,
    `C 6 ${BULB_CY + ARC_K} ${BULB_CX - ARC_K} 76 ${BULB_CX} 76`,
    `L ${shoulderEnd} 76`,
    `C ${c2x} 76 ${w} 82.5 ${w} 92`,
  ];

  return {
    fill: `${open.join(" ")} Z`,
    stroke: open.join(" "),
  };
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export function ThemeDroplet({ theme, onChange, labels }: ThemeDropletProps) {
  const uid = useId().replace(/:/g, "");
  const [open, setOpen] = useState(false);
  const [width, setWidth] = useState(REST_W);
  const widthRef = useRef(REST_W);
  const rafRef = useRef<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = open ? OPEN_W : REST_W;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const start = widthRef.current;
    if (Math.abs(start - target) < 0.5) {
      return;
    }

    const duration = reduced ? 1 : open ? 460 : 360;
    const t0 = performance.now();

    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const next = start + (target - start) * easeOutCubic(p);
      widthRef.current = next;
      setWidth(next);
      if (p < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleBlur = useCallback((e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setOpen(false);
    }
  }, []);

  const paths = buildDropletPaths(width);
  const clipId = `droplet-clip-${uid}`;
  const rimGradId = `droplet-rim-${uid}`;
  const innerBevelId = `droplet-bevel-${uid}`;

  return (
    <div
      ref={rootRef}
      className={cx("theme-droplet", open && "is-open")}
      style={{ width, height: DROPLET_H }}
      role="region"
      aria-label={labels.groupLabel}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={handleBlur}
      onClick={() => {
        if (!open) setOpen(true);
      }}
    >
      {/* Dedicated sibling shadow layer so parent never uses filter: drop-shadow (preserves live backdrop-filter blur) */}
      <svg className="theme-droplet__shadow" width={width} height={DROPLET_H} aria-hidden="true">
        <path d={paths.fill} />
      </svg>

      {/* Live frosted liquid-glass layer clipped cleanly to the single continuous droplet path */}
      <div
        className="theme-droplet__glass"
        style={{
          clipPath: `path("${paths.fill}")`,
          WebkitClipPath: `path("${paths.fill}")`,
        }}
        aria-hidden="true"
      />

      {/* Continuous liquid-glass specular bevel & chromatic rim */}
      <svg className="theme-droplet__frame" width={width} height={DROPLET_H} aria-hidden="true">
        <defs>
          <clipPath id={clipId}>
            <path d={paths.fill} />
          </clipPath>
          <linearGradient id={rimGradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--droplet-rim-start)" />
            <stop offset="48%" stopColor="var(--droplet-rim-mid)" />
            <stop offset="100%" stopColor="var(--droplet-rim-end)" />
          </linearGradient>
          <linearGradient id={innerBevelId} x1="0.15" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stopColor="var(--droplet-bevel-top)" />
            <stop offset="45%" stopColor="rgba(255, 255, 255, 0)" />
            <stop offset="100%" stopColor="var(--droplet-bevel-bottom)" />
          </linearGradient>
        </defs>
        {/* Soft inner liquid specular lip clipped strictly inside the glass */}
        <path
          className="theme-droplet__bevel"
          d={paths.stroke}
          fill="none"
          stroke={`url(#${innerBevelId})`}
          clipPath={`url(#${clipId})`}
        />
        {/* Crisp outer glass refraction rim */}
        <path
          className="theme-droplet__stroke"
          d={paths.stroke}
          fill="none"
          stroke={`url(#${rimGradId})`}
        />
      </svg>

      {/* Resting droplet icon nested at the heart of the bulb */}
      <span className="theme-droplet__indicator" aria-hidden="true">
        {theme === "dark" ? <MoonIcon size={19} /> : <SunIcon size={19} />}
      </span>

      {/* Day / Night controls revealed inside the elongated glass capsule */}
      <div className="theme-droplet__controls" role="group" aria-label={labels.groupLabel}>
        <button
          type="button"
          className={cx("theme-droplet__option", theme === "light" && "is-active")}
          aria-pressed={theme === "light"}
          onClick={(e) => {
            e.stopPropagation();
            onChange("light");
            setOpen(false);
          }}
        >
          <SunIcon size={16} />
          <span>{labels.light}</span>
        </button>

        <button
          type="button"
          className={cx("theme-droplet__option", theme === "dark" && "is-active")}
          aria-pressed={theme === "dark"}
          onClick={(e) => {
            e.stopPropagation();
            onChange("dark");
            setOpen(false);
          }}
        >
          <MoonIcon size={16} />
          <span>{labels.dark}</span>
        </button>
      </div>
    </div>
  );
}
