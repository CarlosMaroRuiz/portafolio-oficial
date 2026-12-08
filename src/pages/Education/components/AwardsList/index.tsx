import { AWARDS_DATA } from "../../data/AWARDS_DATA";
import Text from "../../../../common/components/Text";
import type { AwardsListProps } from "./type";

export function AwardsList({
  awards = AWARDS_DATA,
  className = "",
}: AwardsListProps) {
  return (
    <ul className={`flex flex-col gap-4 ${className}`.trim()}>
      {awards.map((award) => (
        <li key={award.title} className="flex items-start gap-3">
          <span className="inline-flex min-w-[2.5rem] items-center justify-center bg-lime px-2 py-1 font-mono text-xs font-bold text-ink">
            {award.place}
          </span>
          <div className="flex flex-col gap-0.5">
            <Text variant="subtitle" as="h3">
              {award.title}
            </Text>
            <Text variant="caption" color="subtle">
              {award.detail}
            </Text>
          </div>
        </li>
      ))}
    </ul>
  );
}