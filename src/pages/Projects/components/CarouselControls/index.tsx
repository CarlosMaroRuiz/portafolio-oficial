import type { CarouselControlsProps } from "./type";

export default function CarouselControls({
  canPrev,
  canNext,
  onPrev,
  onNext,
}: CarouselControlsProps) {
  return (
    <div
      className="flex items-center gap-2"
      role="group"
      aria-label="Controles del carrusel de proyectos"
    >
      <button
        type="button"
        onClick={onPrev}
        disabled={!canPrev}
        aria-label="Proyecto anterior"
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-border bg-surface font-mono text-sm text-ink transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple motion-reduce:transition-none"
      >
        ←
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={!canNext}
        aria-label="Siguiente proyecto"
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-border bg-surface font-mono text-sm text-ink transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple motion-reduce:transition-none"
      >
        →
      </button>
    </div>
  );
}
