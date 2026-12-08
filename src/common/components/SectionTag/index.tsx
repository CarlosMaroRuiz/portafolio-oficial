import Text from "../Text";
import type { SectionTagProps } from "./type";
import { useSectionTag } from "./useSectionTag";

export default function SectionTag({
  id,
  index,
  label,
  color = "purple",
  className = "",
}: SectionTagProps) {
  const { formattedIndex, containerClassName } = useSectionTag({
    index,
    className,
  });

  return (
    <div id={id} className={containerClassName}>
      <Text variant="mono" color={color} aria-hidden="true">
        {formattedIndex}
      </Text>
      <Text variant="mono" color={color}>
        {label}
      </Text>
    </div>
  );
}
