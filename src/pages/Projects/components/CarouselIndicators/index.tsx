import Text from "../../../../common/components/Text";
import type { CarouselIndicatorsProps } from "./type";

export default function CarouselIndicators({
  items,
  activeIndex,
  onSelect,
}: CarouselIndicatorsProps) {
  return (
    <div
      className="mt-6 flex items-center justify-between gap-4"
      aria-label="Indicadores de proyectos"
    >
      <div className="flex items-center gap-2">
        {items.map((project, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={project.number}
              type="button"
              onClick={() => onSelect(idx)}
              aria-label={`Ir al proyecto ${project.number}: ${project.title}`}
              aria-current={isActive ? "true" : undefined}
              className={`h-2.5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple motion-reduce:transition-none ${
                isActive ? "w-8 bg-ink" : "w-2.5 bg-border hover:bg-ink-muted"
              }`}
            />
          );
        })}
      </div>

      <Text variant="caption" color="subtle" uppercase>
        {String(activeIndex + 1).padStart(2, "0")} /{" "}
        {String(items.length).padStart(2, "0")}
      </Text>
    </div>
  );
}
