import { useMemo } from "react";
import { COLOR_CLASSES, DEFAULT_ELEMENT, VARIANT_CLASSES } from "../constants";
import type { UseTextParams, UseTextReturn } from "./type";

export function useText({
  variant = "body",
  color = "ink",
  as,
  uppercase = false,
  className = "",
}: UseTextParams): UseTextReturn {
  const Component = as ?? DEFAULT_ELEMENT[variant];

  const textClassName = useMemo(
    () =>
      [
        VARIANT_CLASSES[variant],
        COLOR_CLASSES[color],
        uppercase ? "uppercase" : "",
        className,
      ]
        .filter(Boolean)
        .join(" "),
    [variant, color, uppercase, className]
  );

  return { Component, textClassName };
}
