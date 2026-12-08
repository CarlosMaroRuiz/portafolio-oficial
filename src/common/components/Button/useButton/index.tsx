import { useMemo } from "react";
import {
  ARROW_CLASSES,
  BASE_CLASSES,
  SIZE_CLASSES,
  VARIANT_CLASSES,
} from "../constants";
import type { UseButtonParams, UseButtonReturn } from "./type";

export function useButton({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
}: UseButtonParams): UseButtonReturn {
  const buttonClassName = useMemo(
    () =>
      [
        BASE_CLASSES,
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        fullWidth ? "w-full" : "",
        className,
      ]
        .filter(Boolean)
        .join(" "),
    [variant, size, fullWidth, className]
  );

  const arrowClassName = useMemo(
    () =>
      `inline-block transition-transform duration-200 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${ARROW_CLASSES[variant]}`,
    [variant]
  );

  return { buttonClassName, arrowClassName };
}
