import { STACK_DATA } from "../../data/STACK_DATA";
import Text from "../../../../common/components/Text";
import type { StackGridProps } from "./type";

export function StackGrid({
  categories = STACK_DATA,
  className = "",
}: StackGridProps) {
  return (
    <div
      className={`grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5 ${className}`.trim()}
    >
      {categories.map((category) => (
        <div key={category.title} className="flex flex-col gap-4">
          <div className="border-b border-purple pb-2">
            <Text variant="caption" color="purple" uppercase>
              {category.title}
            </Text>
          </div>

          <ul className="flex flex-col gap-2.5">
            {category.items.map((item) => (
              <li key={item}>
                <Text variant="body-sm" color="ink">
                  {item}
                </Text>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}