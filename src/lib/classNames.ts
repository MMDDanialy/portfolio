export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

export type ButtonVariant = "primary" | "secondary" | "inverse" | "quiet";

export function buttonClass(variant: ButtonVariant = "primary", extra?: string): string {
  return cx("btn", `btn--${variant}`, extra);
}
