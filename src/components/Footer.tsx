import { ELSEWHERE_LINKS, EMAIL_HREF } from "../data/contact";
import { UI_COPY, type Lang } from "../data/i18n";
import { ArrowUp, ArrowUpRight, MailIcon } from "./Icons";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ lang }: { lang: Lang }) {
  const copy = UI_COPY[lang];

  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-top">
          <div>
            <p className="footer-brand__name">{copy.brandName}</p>
            <p className="footer-brand__sub">{copy.footer.sub}</p>
          </div>

          <div className="footer-links">
            <a href={EMAIL_HREF} className="footer-pill">
              <MailIcon size={15} />
              <span>{copy.footer.email}</span>
            </a>
            {ELSEWHERE_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-pill"
              >
                <span>{link.label}</span>
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {CURRENT_YEAR} {copy.brandName} — {copy.footer.copyright}
          </span>
          <a href="#hero" className="footer-top-link">
            <span>{copy.footer.backToTop}</span>
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
