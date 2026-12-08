import Section from "../../common/components/Section";
import SectionTag from "../../common/components/SectionTag";
import Text from "../../common/components/Text";
import CarouselControls from "./components/CarouselControls";
import CarouselIndicators from "./components/CarouselIndicators";
import ProjectCard from "./components/ProjectCard";
import { PROJECTS_DATA } from "./constants";
import { useProjectsCarousel } from "./hooks/useProjectsCarousel";

export default function Projects() {
  const {
    trackRef,
    activeIndex,
    canPrev,
    canNext,
    updateScrollState,
    scrollToIndex,
    handlePrev,
    handleNext,
    interactionHandlers,
  } = useProjectsCarousel(PROJECTS_DATA.length);

  return (
    <Section id="proyectos" aria-labelledby="proyectos-heading" bordered>
      <div
        className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        data-reveal
      >
        <div className="flex flex-col gap-3">
          <SectionTag index="02" label="PROYECTOS" />
          <Text id="proyectos-heading" variant="display-lg" as="h2">
            Proyectos destacados
          </Text>
        </div>

        <div className="flex items-center justify-between gap-6 sm:justify-end">
          <Text variant="caption" color="subtle" uppercase>
            PRODUCCIÓN · HACKATHONES · CLOUD
          </Text>

          <CarouselControls
            canPrev={canPrev}
            canNext={canNext}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        </div>
      </div>

      <div
        role="region"
        aria-roledescription="carrusel"
        aria-label="Lista de proyectos destacados"
        data-reveal
        {...interactionHandlers}
      >
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          className="flex gap-6 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {PROJECTS_DATA.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>

        <CarouselIndicators
          items={PROJECTS_DATA}
          activeIndex={activeIndex}
          onSelect={scrollToIndex}
        />
      </div>
    </Section>
  );
}
