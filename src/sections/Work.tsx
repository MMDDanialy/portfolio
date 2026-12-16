import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  CATEGORY_LABELS_FA,
  PROJECTS_FA,
  UI_COPY,
  type Lang,
} from "../data/i18n";
import {
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  PROJECTS,
  getProject,
  type Project,
  type ProjectCategory,
} from "../data/projects";
import { cx } from "../lib/classNames";
import { ArrowLeft, ArrowRight, ArrowUpRight, CloseIcon } from "../components/Icons";
import { Diagram } from "../components/Plates";
import { LinkButton, StatusPill } from "../components/ui";

export type WorkFilter = ProjectCategory | "all";

interface WorkProps {
  lang: Lang;
  filter: WorkFilter;
  onFilterChange: (next: WorkFilter) => void;
  inspectedSlug: string | null;
  onInspectProject: (slug: string | null) => void;
}

const FEATURED_SLUGS = new Set(["self-repairing-learning-system", "dadban"]);

function parseWorkSlug(hash: string): string | null {
  const match = hash.match(/^#work\/([a-z0-9-]+)$/i);
  return match ? match[1] : null;
}

function localizeProject(project: Project, lang: Lang) {
  if (lang === "en") return project;
  const tr = PROJECTS_FA[project.slug];
  if (!tr) return project;
  return {
    ...project,
    title: tr.title,
    kicker: tr.kicker,
    summary: tr.summary,
    description: tr.description,
    highlights: tr.highlights,
    badges: project.badges.map((b, i) => ({
      ...b,
      label: tr.badges[i] ?? b.label,
    })),
    accessNote: tr.accessNote ?? project.accessNote,
    plateCaption: tr.plateCaption,
  };
}

export function Work({
  lang,
  filter,
  onFilterChange,
  inspectedSlug,
  onInspectProject,
}: WorkProps) {
  const [highlightedSlug, setHighlightedSlug] = useState<string | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const copy = UI_COPY[lang].work;
  const catLabels = lang === "fa" ? CATEGORY_LABELS_FA : CATEGORY_LABELS;

  const counts = useMemo(() => {
    const map: Record<WorkFilter, number> = {
      all: PROJECTS.length,
      ml: 0,
      llm: 0,
      software: 0,
      embedded: 0,
    };
    for (const p of PROJECTS) map[p.category] += 1;
    return map;
  }, []);

  const visibleProjects = useMemo(
    () => (filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter],
  );

  const inspectedRaw = inspectedSlug ? getProject(inspectedSlug) : undefined;
  const inspectedProject = inspectedRaw ? localizeProject(inspectedRaw, lang) : undefined;

  useEffect(() => {
    const handleHash = () => {
      const slug = parseWorkSlug(window.location.hash);
      if (!slug || !getProject(slug)) return;
      onFilterChange("all");
      setHighlightedSlug(slug);
      requestAnimationFrame(() => {
        const el = document.getElementById(`work/${slug}`);
        el?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      window.setTimeout(() => setHighlightedSlug(null), 2400);
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, [onFilterChange]);

  useEffect(() => {
    if (!inspectedProject) return;
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onInspectProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [inspectedProject, onInspectProject]);

  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="shell">
        <div className="section-header reveal">
          <div className="section-header__copy">
            <p className="section-kicker">
              <span className="section-kicker__num tnum">02</span>
              <span>{copy.kicker}</span>
            </p>
            <h2 id="work-title" className="section-title">
              {copy.title}
            </h2>
            <p className="section-lead">{copy.lead}</p>
          </div>

          <div className="work-toolbar" role="toolbar" aria-label={copy.filterAria}>
            {CATEGORY_ORDER.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  className={cx("filter-pill", active && "is-active")}
                  aria-pressed={active}
                  onClick={() => onFilterChange(cat)}
                >
                  <span>{catLabels[cat]}</span>
                  <span className="filter-pill__count tnum">{counts[cat]}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="work-grid">
          {visibleProjects.map((raw) => {
            const project = localizeProject(raw, lang);
            const isFeatured = filter === "all" && FEATURED_SLUGS.has(project.slug);
            const isDarkStage = isFeatured || project.flagship;

            return (
              <article
                key={project.slug}
                id={`work/${project.slug}`}
                className={cx(
                  "glass-card work-card",
                  isFeatured && "work-card--featured",
                  highlightedSlug === project.slug && "is-highlighted",
                )}
              >
                <div>
                  <button
                    type="button"
                    className={cx(
                      "work-card__media",
                      isDarkStage ? "work-card__media--dark" : "work-card__media--light",
                    )}
                    aria-label={`${copy.inspect}: ${project.title}`}
                    onClick={() => onInspectProject(project.slug)}
                  >
                    <img
                      src={project.cover}
                      alt={project.alt}
                      width={isDarkStage ? 1280 : 960}
                      height={isDarkStage ? 720 : 600}
                      loading={isFeatured ? "eager" : "lazy"}
                      decoding="async"
                      className="work-card__img"
                    />
                    <span className="work-card__fig tnum" dir="ltr">
                      Fig. {project.id}
                      {project.flagship ? ` · ${copy.flagshipTag}` : ""}
                    </span>
                    <span className="work-card__schematic-tag" aria-hidden="true">
                      {copy.schematicTag}
                    </span>
                  </button>

                  <div className="work-card__body">
                    <div className="work-card__meta">
                      <span className="work-card__category">{catLabels[project.category]}</span>
                      {project.badges[0] && (
                        <StatusPill tone={project.badges[0].tone}>
                          {project.badges[0].label}
                        </StatusPill>
                      )}
                    </div>

                    <h3 className="work-card__title">{project.title}</h3>
                    <p className="work-card__summary">{project.summary}</p>

                    <ul className="work-card__stack" dir="ltr" aria-label="Technology stack">
                      {project.stack.slice(0, isFeatured ? 6 : 4).map((tech) => (
                        <li key={tech} className="stack-chip">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <footer className="work-card__foot">
                  <button
                    type="button"
                    className="work-card__inspect"
                    onClick={() => onInspectProject(project.slug)}
                  >
                    <span>{copy.inspect}</span>
                    {lang === "fa" ? <ArrowLeft size={15} /> : <ArrowRight size={15} />}
                  </button>

                  {project.links.length > 0 ? (
                    <div className="work-card__ext-links">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="work-card__ext"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight size={13} />
                        </a>
                      ))}
                    </div>
                  ) : (
                    project.accessNote && (
                      <span className="work-card__note">{project.accessNote}</span>
                    )
                  )}
                </footer>
              </article>
            );
          })}
        </div>
      </div>

      {inspectedProject &&
        createPortal(
          <div
            className="modal-backdrop"
            role="presentation"
            onClick={(e) => {
              if (e.target === e.currentTarget) onInspectProject(null);
            }}
          >
          <div
            className="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <div className="modal-head">
              <div>
                <div className="modal-head__meta">
                  <span className="modal-head__fig tnum">
                    Fig. {inspectedProject.id} · {catLabels[inspectedProject.category]}
                  </span>
                  {inspectedProject.badges.map((badge) => (
                    <StatusPill key={badge.label} tone={badge.tone}>
                      {badge.label}
                    </StatusPill>
                  ))}
                </div>
                <h3 id="modal-project-title" className="modal-head__title">
                  {inspectedProject.title}
                </h3>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                className="modal-close"
                aria-label={copy.modalCloseAria}
                onClick={() => onInspectProject(null)}
              >
                <CloseIcon size={18} />
              </button>
            </div>

            <div className="modal-body">
              <div>
                <div
                  className="blueprint-stage blueprint-stage--dark modal-stage"
                  dir="ltr"
                  role="img"
                  aria-label={inspectedProject.alt}
                >
                  <Diagram id={inspectedProject.diagram} />
                </div>
                <p className="modal-caption">
                  Fig. {inspectedProject.id} — {inspectedProject.plateCaption}
                </p>
              </div>

              <div className="modal-grid">
                <div className="modal-block modal-block--full">
                  <p className="modal-block__label">{copy.modalOverview}</p>
                  <p className="modal-block__text">{inspectedProject.description}</p>
                </div>

                <div className="modal-block">
                  <p className="modal-block__label">{copy.modalHighlights}</p>
                  <ul className="modal-block__text" style={{ display: "grid", gap: "8px" }}>
                    {inspectedProject.highlights.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="modal-block">
                  <p className="modal-block__label">{copy.modalStack}</p>
                  <ul className="work-card__stack" dir="ltr" style={{ paddingBlockStart: 0 }}>
                    {inspectedProject.stack.map((tech) => (
                      <li key={tech} className="stack-chip">
                        {tech}
                      </li>
                    ))}
                  </ul>
                  {inspectedProject.accessNote && (
                    <p
                      className="modal-block__text"
                      style={{ marginBlockStart: "14px", fontSize: "0.8rem" }}
                    >
                      {inspectedProject.accessNote}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="modal-foot">
              <span className="work-card__note">{inspectedProject.kicker}</span>
              <div className="modal-actions">
                {inspectedProject.links.map((link) => (
                  <LinkButton
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="ico" size={14} />
                  </LinkButton>
                ))}
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={() => onInspectProject(null)}
                >
                  {copy.modalClose}
                </button>
              </div>
            </div>
          </div>
        </div>,
          document.body,
        )}
    </section>
  );
}
