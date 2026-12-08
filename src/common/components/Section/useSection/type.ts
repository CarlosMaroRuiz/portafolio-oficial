import type { SectionBackground } from "../type";

export type UseSectionParams = {
  bordered?: boolean;
  bg?: SectionBackground;
  className?: string;
  containerClassName?: string;
};

export type UseSectionReturn = {
  sectionClassName: string;
  innerClassName: string;
};
