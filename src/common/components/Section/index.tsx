import type { SectionProps } from "./type";
import { useSection } from "./useSection";

export default function Section({
  id,
  "aria-labelledby": ariaLabelledBy,
  children,
  bordered = false,
  bg = "bg",
  className = "",
  containerClassName = "",
}: SectionProps) {
  const { sectionClassName, innerClassName } = useSection({
    bordered,
    bg,
    className,
    containerClassName,
  });

  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={sectionClassName}
    >
      <div className={innerClassName}>{children}</div>
    </section>
  );
}
