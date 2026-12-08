import Text from "../../../../common/components/Text";
import type { SectionColumnProps } from "./type";

export function SectionColumn({
  title,
  children,
  className = "",
}: SectionColumnProps) {
  return (
    <div className={`flex flex-col gap-4 ${className}`.trim()}>
      <div className="border-b border-border pb-2">
        <Text variant="caption" color="purple" uppercase>
          {title}
        </Text>
      </div>
      {children}
    </div>
  );
}