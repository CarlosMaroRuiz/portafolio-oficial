import type { ButtonSize, ButtonVariant } from "./type";

export const BASE_CLASSES =
  "group inline-flex items-center justify-between gap-4 font-mono uppercase tracking-[0.14em] transition-colors duration-200 motion-reduce:transition-none cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple disabled:opacity-50 disabled:pointer-events-none";

export const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-ink text-surface border border-ink hover:bg-ink/90",
  secondary: "bg-surface text-ink border border-border hover:border-ink",
  ghost: "bg-transparent text-ink border border-transparent hover:text-purple",
};

export const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-4 py-2.5 text-[11px]",
  md: "px-5 py-3.5 text-xs",
  lg: "px-6 py-4 text-xs",
};

export const ARROW_CLASSES: Record<ButtonVariant, string> = {
  primary: "text-lime",
  secondary: "text-ink",
  ghost: "text-purple",
};
