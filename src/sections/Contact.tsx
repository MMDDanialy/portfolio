import { useCallback, useEffect, useRef, useState } from "react";
import {
  ELSEWHERE_LINKS,
  EMAIL_HREF,
  PHONE_HREF,
  PROFILE,
  RESUME_OPTIONS,
} from "../data/contact";
import { UI_COPY, type Lang } from "../data/i18n";
import {
  ArrowUpRight,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  MailIcon,
  PhoneIcon,
} from "../components/Icons";
import { LinkButton } from "../components/ui";

type CopyTarget = "email" | "phone" | null;

export function Contact({ lang }: { lang: Lang }) {
  const [copied, setCopied] = useState<CopyTarget>(null);
  const emailRef = useRef<HTMLParagraphElement>(null);
  const phoneRef = useRef<HTMLParagraphElement>(null);
  const timerRef = useRef<number | null>(null);
  const copy = UI_COPY[lang].contact;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = useCallback(async (target: Exclude<CopyTarget, null>) => {
    const text = target === "email" ? PROFILE.email : PROFILE.phone;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const input = document.createElement("textarea");
        input.value = text;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      setCopied(target);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(null), 2000);
    } catch {
      const node = target === "email" ? emailRef.current : phoneRef.current;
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
            <div className="contact-dock__detail">
              <p className="contact-dock__email-label">{copy.emailLabel}</p>
              <p ref={emailRef} className="contact-dock__email" dir="ltr">
                {PROFILE.email}
              </p>
              <div className="contact-dock__actions">
                <LinkButton href={EMAIL_HREF} variant="inverse">
                  <MailIcon className="ico" size={15} />
                  <span>{copy.emailMe}</span>
                </LinkButton>
                <button
                  type="button"
                  className="btn btn--dark-glass"
                  onClick={() => handleCopy("email")}
                >
                  {copied === "email" ? (
                    <CheckIcon className="ico" size={15} />
                  ) : (
                    <CopyIcon className="ico" size={15} />
                  )}
                  <span>{copied === "email" ? copy.copied : copy.copyEmail}</span>
                </button>
              </div>
            </div>

            <div className="contact-dock__detail">
              <p className="contact-dock__email-label">{copy.phoneLabel}</p>
              <p ref={phoneRef} className="contact-dock__email" dir="ltr">
                {PROFILE.phone}
              </p>
              <div className="contact-dock__actions">
                <LinkButton href={PHONE_HREF} variant="inverse">
                  <PhoneIcon className="ico" size={15} />
                  <span>{copy.callMe}</span>
                </LinkButton>
                <button
                  type="button"
                  className="btn btn--dark-glass"
                  onClick={() => handleCopy("phone")}
                >
                  {copied === "phone" ? (
                    <CheckIcon className="ico" size={15} />
                  ) : (
                    <CopyIcon className="ico" size={15} />
                  )}
                  <span>{copied === "phone" ? copy.phoneCopied : copy.copyPhone}</span>
                </button>
              </div>
            </div>

            <span className="sr-only" aria-live="polite">
              {copied === "email" ? copy.copiedLive : copied === "phone" ? copy.phoneCopiedLive : ""}
            </span>

            <div className="contact-dock__elsewhere">
              <span className="contact-dock__elsewhere-label">{copy.elsewhere}</span>
              <div className="contact-dock__links">
                {RESUME_OPTIONS.map((item) => (
                  <a
                    key={item.lang}
                    href={item.href}
                    download={item.filename}
                    target="_blank"
                    rel="noopener noreferrer"
                    lang={item.lang}
                    className="contact-dock__link contact-dock__link--resume"
                    aria-label={item.lang === "en" ? copy.resumeEnAria : copy.resumeFaAria}
                  >
                    <DownloadIcon size={13} />
                    <span>{item.lang === "en" ? copy.resumeEn : copy.resumeFa}</span>
                  </a>
                ))}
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
