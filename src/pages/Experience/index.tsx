import Section from "../../common/components/Section";
import SectionTag from "../../common/components/SectionTag";
import Text from "../../common/components/Text";
import ExperienceRow from "./components/ExperienceRow";
import { EXPERIENCE_DATA } from "./constants";

export default function Experience() {
  return (
    <Section id="experiencia" aria-labelledby="experiencia-heading" bordered>
      <div
        className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        data-reveal
      >
        <div className="flex flex-col gap-3">
          <SectionTag index="04" label="EXPERIENCIA" />
          <Text id="experiencia-heading" variant="display-lg" as="h2">
            Experiencia profesional
          </Text>
        </div>

        <Text variant="caption" color="subtle" uppercase>
          CARRERA Y TRAYECTORIA PROFESIONAL
        </Text>
      </div>

      <ol className="divide-y divide-border border-y border-border" data-reveal>
        {EXPERIENCE_DATA.map((item) => (
          <ExperienceRow key={item.company} item={item} />
        ))}
      </ol>
    </Section>
  );
}
