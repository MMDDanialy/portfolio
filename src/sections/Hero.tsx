import { useCallback, useEffect, useRef, useState } from "react";
import { CAPABILITY_DOMAINS, TOTAL_SKILLS } from "../data/capabilities";
import { PROFILE } from "../data/contact";
import { PROJECTS_FA, UI_COPY, type Lang } from "../data/i18n";
import { PROJECTS } from "../data/projects";
import { cx } from "../lib/classNames";
import { ArrowDown, ArrowLeft, ArrowRight, CheckIcon, CopyIcon } from "../components/Icons";
import { HeroSchematic } from "../components/Plates";
import { LinkButton } from "../components/ui";

interface HeroProps {
  lang: Lang;
  onInspectProject: (slug: string) => void;
}

export function Hero({ lang, onInspectProject }: HeroProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const copy = UI_COPY[lang];
  const flagship = PROJECTS.find((p) => p.flagship) ?? PROJECTS[0];
  const flagshipTitle = lang === "fa" ? (PROJECTS_FA[flagship.slug]?.title ?? flagship.title) : flagship.title;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const input = document.createElement("textarea");
        input.value = PROFILE.email;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }, []);

  return (
    <section id="hero" className="section hero" aria-labelledby="hero-title">
      <div className="shell">
        <div className="hero-grid">
          <div>
            <div className="hero-meta-row">
              <span className="hero-chip">
                <span className="hero-chip__dot" aria-hidden="true" />
                {copy.hero.chip}
              </span>
              <span className="hero-loc">{copy.hero.location}</span>
            </div>

            <h1 id="hero-title" className="hero-title">
              {copy.hero.titleStart}
              <span className="hero-title__accent">{copy.hero.titleAccent}</span>
              {copy.hero.titleEnd}
            </h1>

            <p className="hero-lead">{copy.hero.lead}</p>

            <div className="hero-actions">
              <LinkButton href="#work" variant="primary">
                {copy.hero.ctaPrimary}
                <ArrowDown className="ico" size={15} />
              </LinkButton>

              <button
                type="button"
                className={cx("btn btn--secondary hero-copy-btn", copied && "is-copied")}
                onClick={handleCopyEmail}
              >
                {copied ? <CheckIcon className="ico" size={15} /> : <CopyIcon className="ico" size={15} />}
                <span dir="ltr">{copied ? copy.hero.copied : PROFILE.email}</span>
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? copy.hero.copiedLive : ""}
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="obsidian-card hero-instrument">
              <div className="hero-instrument__head">
                <span className="hero-instrument__label">{copy.hero.schematicLabel}</span>
                <span className="hero-instrument__badge tnum" dir="ltr">
                  DISTILL / RAG / API
                </span>
              </div>

              <div className="blueprint-stage blueprint-stage--dark hero-dial-stage" dir="ltr">
                <HeroSchematic />
              </div>

              <div className="hero-facts">
                <div className="hero-fact">
                  <span className="hero-fact__num tnum">{PROJECTS.length}</span>
                  <span className="hero-fact__label">{copy.hero.factSystems}</span>
                </div>
                <div className="hero-fact">
                  <span className="hero-fact__num tnum">{TOTAL_SKILLS}</span>
                  <span className="hero-fact__label">{copy.hero.factSkills}</span>
                </div>
                <div className="hero-fact">
                  <span className="hero-fact__num tnum">{CAPABILITY_DOMAINS.length}</span>
                  <span className="hero-fact__label">{copy.hero.factDomains}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="glass-card hero-spotlight"
              onClick={() => onInspectProject(flagship.slug)}
            >
              <span className="hero-spotlight__left">
                <span className="hero-spotlight__icon tnum" dir="ltr">
                  Fig.{flagship.id}
                </span>
                <span>
                  <span className="hero-spotlight__kicker">{copy.hero.spotlightKicker}</span>
                  <span className="hero-spotlight__title">{flagshipTitle}</span>
                </span>
              </span>
              <span className="hero-spotlight__arrow" aria-hidden="true">
                {lang === "fa" ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
