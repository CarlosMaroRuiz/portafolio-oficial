import { useMemo } from "react";
import { CONTAINER_CLASSES } from "../constants";
import type { UseSectionTagParams, UseSectionTagReturn } from "./type";

export function useSectionTag({
  index,
  className = "",
}: UseSectionTagParams): UseSectionTagReturn {
  const formattedIndex = useMemo(
    () => (index.startsWith("/") ? index : `/${index}`),
    [index]
  );

  const containerClassName = useMemo(
    () => [CONTAINER_CLASSES, className].filter(Boolean).join(" "),
    [className]
  );

  return { formattedIndex, containerClassName };
}
