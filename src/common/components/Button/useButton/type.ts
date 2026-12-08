import type { ButtonSize, ButtonVariant } from "../type";

export type UseButtonParams = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
};

export type UseButtonReturn = {
  buttonClassName: string;
  arrowClassName: string;
};
