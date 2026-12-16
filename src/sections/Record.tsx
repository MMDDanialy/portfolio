import { RECORD_FA, RECORD_KIND_LABELS_FA, UI_COPY, type Lang } from "../data/i18n";
import { RECORD_ENTRIES, RECORD_KIND_LABELS, isSecondaryRecord } from "../data/record";
import { cx } from "../lib/classNames";

export function Record({ lang }: { lang: Lang }) {
  const copy = UI_COPY[lang].record;
  const kindLabels = lang === "fa" ? RECORD_KIND_LABELS_FA : RECORD_KIND_LABELS;

  return (
    <section id="record" className="section" aria-labelledby="record-title">
      <div className="shell">
        <div className="section-header reveal">
          <div className="section-header__copy">
            <p className="section-kicker">
              <span className="section-kicker__num tnum">04</span>
              <span>{copy.kicker}</span>
            </p>
            <h2 id="record-title" className="section-title">
              {copy.title}
            </h2>
            <p className="section-lead">{copy.lead}</p>
          </div>
        </div>

        <div className="glass-card record-shell reveal">
          <ol className="ledger">
            {RECORD_ENTRIES.map((raw) => {
              const tr = lang === "fa" ? RECORD_FA[raw.title] : undefined;
              const entry = tr ? { ...raw, ...tr } : raw;
              const secondary = isSecondaryRecord(raw.kind);

              return (
                <li
                  key={`${raw.kind}-${raw.title}`}
                  className={cx(
                    "ledger__row",
                    raw.ongoing && "ledger__row--ongoing",
                    secondary && "ledger__row--secondary",
                  )}
                >
                  <p className={cx("ledger__date tnum", raw.ongoing && "is-ongoing")}>
                    {raw.ongoing && <span className="ledger__dot" aria-hidden="true" />}
                    {entry.date}
                  </p>
                  <div className="ledger__body">
                    <p className="ledger__kind">{kindLabels[raw.kind]}</p>
                    {secondary ? (
                      <p className="ledger__title ledger__title--secondary">{entry.title}</p>
                    ) : (
                      <h3 className="ledger__title">{entry.title}</h3>
                    )}
                    {entry.meta.length > 0 && (
                      <p className="ledger__meta">{entry.meta.join(" · ")}</p>
                    )}
                    {entry.detail && <p className="ledger__detail">{entry.detail}</p>}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
