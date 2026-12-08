import Text from "../../../../common/components/Text";
import {
  MEDIA_CONTENT_CLASSES,
  MEDIA_FRAME_CLASSES,
  THEME_STYLES,
} from "../../constants";
import ProjectVideo from "../ProjectVideo";
import type { ProjectCardProps } from "./type";

export default function ProjectCard({ project }: ProjectCardProps) {
  const style = THEME_STYLES[project.theme];

  return (
    <article className="group flex w-[88%] shrink-0 snap-start flex-col border border-border bg-surface transition-colors hover:border-ink sm:w-[72%] md:w-[calc(50%-12px)] lg:w-[calc(44%-12px)] xl:w-[calc(40%-12px)] motion-reduce:transition-none">
      <div className={`flex flex-col justify-between p-6 ${style.top}`}>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <Text variant="caption" color={style.caseColor} uppercase>
            {project.caseLabel}
          </Text>
          <Text variant="caption" color={style.statusColor} uppercase>
            {project.status}
          </Text>
        </div>

        <Text variant="display-md" color={style.numberColor}>
          {project.number}
        </Text>
      </div>

      {project.video && (
        <div className={MEDIA_FRAME_CLASSES}>
          <ProjectVideo
            video={project.video}
            label={project.imageAlt ?? project.title}
          />
        </div>
      )}

      {!project.video && project.image && (
        <div className={MEDIA_FRAME_CLASSES}>
          <img
            src={project.image}
            alt={project.imageAlt ?? project.title}
            loading="lazy"
            className={MEDIA_CONTENT_CLASSES}
          />
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between gap-6 p-6">
        <div className="flex flex-col gap-2">
          <Text variant="title" as="h3">
            {project.title}
          </Text>
          <Text variant="body-sm" color="muted">
            {project.description}
          </Text>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-border pt-4">
          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-purple hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple"
            >
              <span>{project.footerLabel}</span>
              <span aria-hidden="true" className="text-sm">
                ↗
              </span>
            </a>
          ) : (
            <>
              <Text variant="caption" color="purple" uppercase>
                {project.footerLabel}
              </Text>
              <span
                aria-hidden="true"
                className="font-mono text-sm text-ink-subtle"
              >
                —
              </span>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
