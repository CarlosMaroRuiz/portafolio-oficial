import type { HTMLAttributes, ReactNode } from "react";

export type TextVariant =
  | "display-xl"
  | "display-lg"
  | "display-md"
  | "title"
  | "subtitle"
  | "body"
  | "body-sm"
  | "mono"
  | "caption";

export type TextColor =
  | "ink"
  | "muted"
  | "subtle"
  | "purple"
  | "lime"
  | "surface";

export type TextElement =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "p"
  | "span"
  | "div"
  | "label";

export type TextProps = Omit<HTMLAttributes<HTMLElement>, "color"> & {
  children: ReactNode;
  variant?: TextVariant;
  color?: TextColor;
  as?: TextElement;
  uppercase?: boolean;
  className?: string;
};
