import Text from "../../../../common/components/Text";
import type { ExperienceRowProps } from "./type";

export default function ExperienceRow({ item }: ExperienceRowProps) {
  return (
    <li className="grid grid-cols-1 items-start gap-4 py-8 sm:grid-cols-12 sm:gap-6">
      <div className="sm:col-span-2">
        <Text variant="mono" color="purple">
          {item.period}
        </Text>
      </div>

      <div className="flex flex-col gap-1 sm:col-span-3">
        <Text variant="title" as="h3" uppercase>
          {item.company}
        </Text>
        <Text variant="body-sm" color="muted">
          {item.role}
        </Text>
        <Text variant="caption" color="subtle">
          {item.location}
        </Text>
      </div>

      <div className="flex flex-col gap-3 sm:col-span-6">
        <ul className="flex list-disc flex-col gap-1.5 pl-4 text-ink-muted">
          {item.highlights.map((point) => (
            <li key={point}>
              <Text variant="body-sm" color="muted" as="span">
                {point}
              </Text>
            </li>
          ))}
        </ul>
        {item.tech && (
          <Text variant="caption" color="purple" uppercase>
            {item.tech}
          </Text>
        )}
      </div>

      <div className="hidden text-right sm:col-span-1 sm:block">
        <Text variant="caption" color="subtle">
          {item.index}
        </Text>
      </div>
    </li>
  );
}
