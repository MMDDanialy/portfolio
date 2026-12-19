import { useEffect, useRef, useState } from "react";
import { getResume, SECTIONS } from "../data/contact";
import { UI_COPY, type Lang } from "../data/i18n";
import { useScrollProgress } from "../hooks/useUi";
import { cx } from "../lib/classNames";
import { ArrowDown, CloseIcon, DownloadIcon, MenuIcon } from "./Icons";
import { LinkButton } from "./ui";

interface HeaderProps {
  active: string;
  lang: Lang;
  onLangChange: (next: Lang) => void;
}

const NAV_SECTIONS = SECTIONS.filter((s) => s.id !== "hero");

export function Header({ active, lang, onLangChange }: HeaderProps) {
  const progress = useScrollProgress();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const copy = UI_COPY[lang];
  const resume = getResume(lang);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const closeSheet = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const getNavLabel = (id: string, full = false): string => {
    switch (id) {
      case "hero":
        return copy.nav.hero;
      case "about":
        return copy.nav.about;
      case "work":
        return full ? copy.nav.workFull : copy.nav.work;
      case "capabilities":
        return copy.nav.capabilities;
      case "record":
        return copy.nav.record;
      case "contact":
        return copy.nav.contact;
      default:
        return id;
    }
  };

  return (
    <>
      <header className="site-header">
        <nav className="header-pill" aria-label={copy.nav.navigation}>
          <a href="#hero" className="brand">
            <span className="brand__mark" aria-hidden="true">
              {lang === "fa" ? "م" : "M"}
            </span>
            <span className="brand__text">
              <span className="brand__name">{copy.brandName}</span>
              <span className="brand__role">{copy.brandRole}</span>
            </span>
          </a>

          <div className="header-nav">
            {NAV_SECTIONS.map((section) => {
              const isActive = active === section.id;
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className={cx("header-nav__link", isActive && "is-active")}
                  aria-current={isActive ? "true" : undefined}
                >
                  {getNavLabel(section.id)}
                </a>
              );
            })}
          </div>

          <div className="header-actions">
            <div className="lang-switch" role="group" aria-label="Language switcher">
              <button
                type="button"
                className={cx("lang-switch__btn", lang === "en" && "is-active")}
                aria-pressed={lang === "en"}
                onClick={() => onLangChange("en")}
              >
                EN
              </button>
              <button
                type="button"
                className={cx("lang-switch__btn lang-switch__btn--fa", lang === "fa" && "is-active")}
                aria-pressed={lang === "fa"}
                onClick={() => onLangChange("fa")}
              >
                فا
              </button>
            </div>

            <a
              href={resume.href}
              download={resume.filename}
              target="_blank"
              rel="noopener noreferrer"
              className="header-resume"
              aria-label={copy.nav.resumeAria}
            >
              <DownloadIcon size={14} />
              <span>{copy.nav.resume}</span>
            </a>

            <LinkButton href="#work" variant="primary" className="header-cta">
              {copy.nav.exploreWork}
              <ArrowDown className="ico" size={14} />
            </LinkButton>

            <button
              ref={triggerRef}
              type="button"
              className="header-menu-btn"
              aria-expanded={open}
              aria-controls="mobile-nav-sheet"
              onClick={() => setOpen(true)}
            >
              <MenuIcon size={16} />
              <span>{copy.nav.index}</span>
            </button>
          </div>

          <div
            className="header-progress"
            aria-hidden="true"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </nav>
      </header>

      {open && (
        <div
          className="sheet-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeSheet();
          }}
        >
          <div
            id="mobile-nav-sheet"
            className="sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sheet-title"
          >
            <div className="sheet__head">
              <p id="sheet-title" className="sheet__title">
                {copy.nav.navigation}
              </p>
              <button
                ref={closeRef}
                type="button"
                className="sheet__close"
                aria-label={copy.nav.closeNav}
                onClick={closeSheet}
              >
                <CloseIcon size={16} />
              </button>
            </div>
            <ul className="sheet__list">
              {SECTIONS.map((section) => {
                const isActive = active === section.id;
                return (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className={cx("sheet__link", isActive && "is-active")}
                      onClick={() => setOpen(false)}
                    >
                      <span>{getNavLabel(section.id, true)}</span>
                      <span className="sheet__num tnum">{section.index}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <a
              href={resume.href}
              download={resume.filename}
              target="_blank"
              rel="noopener noreferrer"
              className="sheet__resume"
              aria-label={copy.nav.resumeAria}
              onClick={() => setOpen(false)}
            >
              <span className="sheet__resume-label">
                <DownloadIcon size={15} />
                <span>{copy.nav.resume}</span>
              </span>
              <span className="sheet__num tnum">PDF</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
