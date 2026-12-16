import { CAPABILITY_DOMAINS, TOTAL_SKILLS } from "../data/capabilities";
import { CAPABILITY_DOMAINS_FA, UI_COPY, type Lang } from "../data/i18n";
import { getFigureNumber, projectHref } from "../data/projects";

interface CapabilitiesProps {
  lang: Lang;
  onSelectFigure: (slug: string) => void;
}

export function Capabilities({ lang, onSelectFigure }: CapabilitiesProps) {
  const copy = UI_COPY[lang].capabilities;

  return (
    <section id="capabilities" className="section" aria-labelledby="capabilities-title">
      <div className="shell">
        <div className="section-header reveal">
          <div className="section-header__copy">
            <p className="section-kicker">
              <span className="section-kicker__num tnum">03</span>
              <span>
                {copy.kicker} · {TOTAL_SKILLS} {copy.skillsCount}
              </span>
            </p>
            <h2 id="capabilities-title" className="section-title">
              {copy.title}
            </h2>
            <p className="section-lead">{copy.lead}</p>
          </div>
        </div>

        <div className="cap-grid">
          {CAPABILITY_DOMAINS.map((domain) => {
            const domainTitle =
              lang === "fa" ? (CAPABILITY_DOMAINS_FA[domain.id] ?? domain.title) : domain.title;
            return (
              <div
                key={domain.id}
                className="glass-card cap-card reveal"
                aria-labelledby={`cap-${domain.id}`}
              >
                <div className="cap-card__head">
                  <span className="cap-card__index tnum">{domain.id}</span>
                  <h3 id={`cap-${domain.id}`} className="cap-card__title">
                    {domainTitle}
                  </h3>
                  <span className="cap-card__count tnum">
                    {domain.skills.length} {copy.skillsUnit}
                  </span>
                </div>

                <ul className="cap-list">
                  {domain.skills.map((skill) => (
                    <li key={skill.name} className="cap-row">
                      <span className="cap-row__name" dir="ltr">
                        {skill.name}
                      </span>
                      <div className="cap-row__refs" dir="ltr">
                        {skill.refs.length > 0 ? (
                          skill.refs.map((slug) => {
                            const fig = getFigureNumber(slug);
                            if (!fig) return null;
                            return (
                              <a
                                key={slug}
                                href={projectHref(slug)}
                                className="fig-ref tnum"
                                onClick={() => onSelectFigure(slug)}
                              >
                                {fig}
                              </a>
                            );
                          })
                        ) : (
                          <span className="fig-ref--empty" aria-label={copy.noLinkedProject}>
                            —
                          </span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
