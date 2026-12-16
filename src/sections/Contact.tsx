import { useCallback, useEffect, useRef, useState } from "react";
import { ELSEWHERE_LINKS, EMAIL_HREF, PROFILE } from "../data/contact";
import { UI_COPY, type Lang } from "../data/i18n";
import { ArrowUpRight, CheckIcon, CopyIcon, MailIcon } from "../components/Icons";
import { LinkButton } from "../components/ui";

export function Contact({ lang }: { lang: Lang }) {
  const [copied, setCopied] = useState(false);
  const emailRef = useRef<HTMLParagraphElement>(null);
  const timerRef = useRef<number | null>(null);
  const copy = UI_COPY[lang].contact;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = useCallback(async () => {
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
      const node = emailRef.current;
      if (node && window.getSelection) {
        const range = document.createRange();
        range.selectNodeContents(node);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
    }
  }, []);

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="shell">
        <div className="obsidian-card contact-dock reveal">
          <div>
            <p className="contact-dock__kicker">{copy.kicker}</p>
            <h2 id="contact-title" className="contact-dock__title">
              {copy.title}
            </h2>
            <p className="contact-dock__lead">{copy.lead}</p>
          </div>

          <div className="contact-dock__card">
            <div>
              <p className="contact-dock__email-label">{copy.emailLabel}</p>
              <p ref={emailRef} className="contact-dock__email" dir="ltr">
                {PROFILE.email}
              </p>
            </div>

            <div className="contact-dock__actions">
              <LinkButton href={EMAIL_HREF} variant="inverse">
                <MailIcon className="ico" size={15} />
                <span>{copy.emailMe}</span>
              </LinkButton>

              <button type="button" className="btn btn--dark-glass" onClick={handleCopy}>
                {copied ? <CheckIcon className="ico" size={15} /> : <CopyIcon className="ico" size={15} />}
                <span>{copied ? copy.copied : copy.copyEmail}</span>
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? copy.copiedLive : ""}
              </span>
            </div>

            <div className="contact-dock__elsewhere">
              <span className="contact-dock__elsewhere-label">{copy.elsewhere}</span>
              <div className="contact-dock__links">
                {ELSEWHERE_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-dock__link"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
