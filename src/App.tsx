import { useCallback, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { SECTIONS } from "./data/contact";
import { UI_COPY, type Lang } from "./data/i18n";
import { useActiveSection, useScrollReveal } from "./hooks/useUi";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { AmbientBackdrop } from "./components/AmbientBackdrop";
import { ThemeDroplet, type ThemeMode } from "./components/ThemeDroplet";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Work, type WorkFilter } from "./sections/Work";
import { Capabilities } from "./sections/Capabilities";
import { Record } from "./sections/Record";
import { Contact } from "./sections/Contact";

const SECTION_IDS = SECTIONS.map((section) => section.id);

function readStoredLang(): Lang {
  try {
    const saved = window.localStorage.getItem("portfolio-lang");
    if (saved === "fa" || saved === "en") return saved;
  } catch {
    // ignore storage errors
  }
  return "en";
}

function readStoredTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem("portfolio-theme");
    if (saved === "dark" || saved === "light") return saved;
  } catch {
    // ignore storage errors
  }
  return "light";
}

export default function App() {
  const [lang, setLang] = useState<Lang>(readStoredLang);
  const [theme, setTheme] = useState<ThemeMode>(readStoredTheme);
  const [filter, setFilter] = useState<WorkFilter>("all");
  const [inspectedSlug, setInspectedSlug] = useState<string | null>(null);
  const active = useActiveSection(SECTION_IDS);
  useScrollReveal();

  const copy = UI_COPY[lang];

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "fa" ? "rtl" : "ltr";
    document.title = copy.pageTitle;
    try {
      window.localStorage.setItem("portfolio-lang", lang);
    } catch {
      // ignore
    }
  }, [lang, copy.pageTitle]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (meta) {
      meta.content = theme === "dark" ? "#070E0D" : "#EEF3F0";
    }
    try {
      window.localStorage.setItem("portfolio-theme", theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const handleSelectFigure = useCallback((_slug: string) => {
    flushSync(() => setFilter("all"));
  }, []);

  const handleInspectProject = useCallback((slug: string | null) => {
    if (slug) {
      flushSync(() => setFilter("all"));
    }
    setInspectedSlug(slug);
  }, []);

  return (
    <>
      <AmbientBackdrop />
      <a className="skip-link" href="#main">
        {copy.skipToContent}
      </a>

      <ThemeDroplet theme={theme} onChange={setTheme} labels={copy.theme} />

      <Header active={active} lang={lang} onLangChange={setLang} />
      <main id="main">
        <Hero lang={lang} onInspectProject={handleInspectProject} />
        <About lang={lang} />
        <Work
          lang={lang}
          filter={filter}
          onFilterChange={setFilter}
          inspectedSlug={inspectedSlug}
          onInspectProject={handleInspectProject}
        />
        <Capabilities lang={lang} onSelectFigure={handleSelectFigure} />
        <Record lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
