import type { ReactNode } from "react";

export type SectionBackground = "bg" | "lime";

export type SectionProps = {
  id: string;
  "aria-labelledby": string;
  children: ReactNode;
  bordered?: boolean;
  bg?: SectionBackground;
  className?: string;
  containerClassName?: string;
};
