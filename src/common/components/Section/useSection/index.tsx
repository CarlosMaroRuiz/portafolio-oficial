import { useMemo } from "react";
import { BG_CLASSES, CONTAINER_CLASSES } from "../constants";
import type { UseSectionParams, UseSectionReturn } from "./type";

export function useSection({
  bordered = false,
  bg = "bg",
  className = "",
  containerClassName = "",
}: UseSectionParams): UseSectionReturn {
  const sectionClassName = useMemo(
    () =>
      [
        BG_CLASSES[bg],
        bordered ? "border-b border-border" : "",
        className,
      ]
        .filter(Boolean)
        .join(" "),
    [bg, bordered, className]
  );

  const innerClassName = useMemo(
    () => [CONTAINER_CLASSES, containerClassName].filter(Boolean).join(" "),
    [containerClassName]
  );

  return { sectionClassName, innerClassName };
}
