import type { TextColor, TextElement, TextVariant } from "./type";

export const VARIANT_CLASSES: Record<TextVariant, string> = {
  "display-xl":
    "font-display uppercase leading-[0.92] tracking-tight text-[2.65rem] sm:text-6xl lg:text-[5.25rem]",
  "display-lg":
    "font-display uppercase leading-[0.95] tracking-tight text-[2.1rem] sm:text-5xl",
  "display-md": "font-display uppercase leading-none text-4xl sm:text-6xl",
  title: "font-sans font-bold leading-snug text-lg sm:text-xl",
  subtitle: "font-sans font-semibold leading-snug text-sm sm:text-base",
  body: "font-sans text-sm sm:text-[15px] leading-relaxed",
  "body-sm": "font-sans text-xs sm:text-sm leading-relaxed",
  mono: "font-mono text-xs uppercase tracking-[0.14em]",
  caption: "font-mono text-[11px] tracking-[0.08em]",
};

export const COLOR_CLASSES: Record<TextColor, string> = {
  ink: "text-ink",
  muted: "text-ink-muted",
  subtle: "text-ink-subtle",
  purple: "text-purple",
  lime: "text-lime",
  surface: "text-surface",
};

export const DEFAULT_ELEMENT: Record<TextVariant, TextElement> = {
  "display-xl": "h1",
  "display-lg": "h2",
  "display-md": "span",
  title: "h3",
  subtitle: "h4",
  body: "p",
  "body-sm": "p",
  mono: "span",
  caption: "span",
};
