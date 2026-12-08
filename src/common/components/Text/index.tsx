import type { TextProps } from "./type";
import { useText } from "./useText";

export default function Text({
  children,
  variant = "body",
  color = "ink",
  as,
  uppercase = false,
  className = "",
  ...rest
}: TextProps) {
  const { Component, textClassName } = useText({
    variant,
    color,
    as,
    uppercase,
    className,
  });

  return (
    <Component className={textClassName} {...rest}>
      {children}
    </Component>
  );
}
