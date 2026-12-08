import type { ButtonProps } from "./type";
import { useButton } from "./useButton";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  showArrow = true,
  icon,
  fullWidth = false,
  className = "",
  ...rest
}: ButtonProps) {
  const { buttonClassName, arrowClassName } = useButton({
    variant,
    size,
    fullWidth,
    className,
  });

  const content = (
    <>
      <span>{children}</span>
      {icon ? (
        <span aria-hidden="true" className={arrowClassName}>
          {icon}
        </span>
      ) : (
        showArrow && (
          <span aria-hidden="true" className={arrowClassName}>
            ↗
          </span>
        )
      )}
    </>
  );

  if ("href" in rest && rest.href !== undefined) {
    const rel =
      rest.target === "_blank"
        ? (rest.rel ?? "noopener noreferrer")
        : rest.rel;

    return (
      <a className={buttonClassName} {...rest} rel={rel}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={buttonClassName} {...rest}>
      {content}
    </button>
  );
}
