import type { TextColor, TextElement, TextVariant } from "../type";

export type UseTextParams = {
  variant?: TextVariant;
  color?: TextColor;
  as?: TextElement;
  uppercase?: boolean;
  className?: string;
};

export type UseTextReturn = {
  Component: TextElement;
  textClassName: string;
};
