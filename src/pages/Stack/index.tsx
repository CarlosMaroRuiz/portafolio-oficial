import Section from "../../common/components/Section";
import SectionTag from "../../common/components/SectionTag";
import Text from "../../common/components/Text";
import { StackGrid } from "./components/StackGrid";

export default function Stack() {
  return (
    <Section
      id="stack"
      aria-labelledby="stack-heading"
      bordered
    >
      <div
        className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        data-reveal
      >
        <div className="flex flex-col gap-3">
          <SectionTag index="05" label="MI STACK" />
          <Text id="stack-heading" variant="display-lg" as="h2">
            Mi Stack
          </Text>
        </div>

        <Text variant="caption" color="subtle" uppercase>
          HERRAMIENTAS PARA CONSTRUIR
        </Text>
      </div>

      <div data-reveal>
        <StackGrid />
      </div>
    </Section>
  );
}
