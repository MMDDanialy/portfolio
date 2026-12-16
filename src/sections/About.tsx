import { UI_COPY, type Lang } from "../data/i18n";

export function About({ lang }: { lang: Lang }) {
  const copy = UI_COPY[lang].about;

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="shell">
        <div className="section-header reveal">
          <div className="section-header__copy">
            <p className="section-kicker">
              <span className="section-kicker__num tnum">01</span>
              <span>{copy.kicker}</span>
            </p>
            <h2 id="about-title" className="section-title">
              {copy.title}
            </h2>
          </div>
        </div>

        <div className="about-bento reveal">
          <div className="glass-card about-bio">
            <p className="about-bio__lead">{copy.lead}</p>
            <div className="about-bio__body">
              <p>{copy.p1}</p>
              <p>{copy.p2}</p>
            </div>
          </div>

          <aside className="obsidian-card about-pillars" aria-label={copy.pillarsTitle}>
            <p className="about-pillars__title">{copy.pillarsTitle}</p>
            <ul className="pillar-list">
              {copy.pillars.map((pillar) => (
                <li key={pillar.name} className="pillar-item">
                  <h3 className="pillar-item__name">{pillar.name}</h3>
                  <p className="pillar-item__desc">{pillar.desc}</p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
