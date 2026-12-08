import type { SectionBackground } from "./type";

export const CONTAINER_CLASSES =
  "mx-auto w-full max-w-[1600px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 xl:px-16";

export const BG_CLASSES: Record<SectionBackground, string> = {
  bg: "bg-bg text-ink",
  lime: "bg-lime text-ink",
};
