import Section from "../../common/components/Section";
import SectionTag from "../../common/components/SectionTag";
import Text from "../../common/components/Text";
import { AwardsList } from "./components/AwardsList";
import { CertificationsList } from "./components/CertificationsList";
import { SectionColumn } from "./components/SectionColumn";
import { EDUCATION_ITEM } from "./constants";

export default function Education() {
  return (
    <Section id="formacion" aria-labelledby="formacion-heading">
      <div className="mb-12 flex flex-col gap-3" data-reveal>
        <SectionTag index="06" label="FORMACIÓN Y LOGROS" />
        <Text id="formacion-heading" variant="display-lg" as="h2">
          Aprender. Construir. Competir.
        </Text>
      </div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8" data-reveal>
        <SectionColumn title="EDUCACIÓN">
          <div className="flex flex-col gap-1">
            <Text variant="subtitle" as="h3">
              {EDUCATION_ITEM.degree}
            </Text>
            <Text variant="body-sm" color="muted">
              {EDUCATION_ITEM.school}
            </Text>
            <Text variant="caption" color="subtle" className="mt-1">
              {EDUCATION_ITEM.period}
            </Text>
          </div>
        </SectionColumn>

        <SectionColumn title="CERTIFICACIONES">
          <CertificationsList />
        </SectionColumn>

        <SectionColumn title="PREMIOS">
          <AwardsList />
        </SectionColumn>
      </div>
    </Section>
  );
}