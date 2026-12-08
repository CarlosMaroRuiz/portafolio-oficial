import Text from "../Text";
import { MARQUEE_ITEMS } from "./constants";
import { useMarquee } from "./useMarquee";

const REPEAT_COUNT = 4;

export default function Marquee() {
  const { containerRef, trackRef, isDragging, handlers } = useMarquee();

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Áreas de especialidad"
      {...handlers}
      className={`w-full overflow-hidden border-y border-ink bg-ink py-3.5 text-surface select-none touch-pan-y ${
        isDragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      <div ref={trackRef} className="flex w-max items-center will-change-transform">
        {Array.from({ length: REPEAT_COUNT }).map((_, groupIndex) => (
          <div
            key={groupIndex}
            aria-hidden={groupIndex > 0 ? "true" : undefined}
            className="flex shrink-0 items-center gap-10 pr-10"
          >
            {MARQUEE_ITEMS.map((item) => (
              <div key={`${groupIndex}-${item}`} className="flex items-center gap-10">
                <Text variant="caption" color="surface" uppercase className="whitespace-nowrap">
                  {item}
                </Text>
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 shrink-0 bg-lime"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
