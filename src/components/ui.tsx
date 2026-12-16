import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import type { BadgeTone } from "../data/projects";
import { buttonClass, cx, type ButtonVariant } from "../lib/classNames";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

export function Button({ variant = "primary", className, children, ...rest }: ButtonProps) {
  return (
    <button type="button" className={buttonClass(variant, className)} {...rest}>
      {children}
    </button>
  );
}

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

export function LinkButton({ variant = "primary", className, children, ...rest }: LinkButtonProps) {
  return (
    <a className={buttonClass(variant, className)} {...rest}>
      {children}
    </a>
  );
}

export function StatusPill({ tone, children }: { tone: BadgeTone; children: ReactNode }) {
  return (
    <span className={cx("status", `status--${tone}`)}>
      <span className="status__dot" aria-hidden="true" />
      {children}
    </span>
  );
}

/** Small index marker used by the TOC and rail labels. */
export function Tick({ className }: { className?: string }) {
  return <span className={cx("tick", className)} aria-hidden="true" />;
}
