import Section from "../../common/components/Section";
import SectionTag from "../../common/components/SectionTag";
import Text from "../../common/components/Text";

export default function About() {
  return (
    <Section
      id="sobre-mi"
      aria-labelledby="sobre-mi-heading"
      bordered
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-4 lg:col-span-5" data-reveal>
          <SectionTag index="03" label="SOBRE MÍ" />
          <Text id="sobre-mi-heading" variant="display-lg" as="h2">
            Tecnología con propósito.
          </Text>
          <Text variant="caption" color="subtle" uppercase>
            CARLOS MARIO RUIZ PINACHO
          </Text>
        </div>

        <div className="flex flex-col gap-5 lg:col-span-7" data-reveal>
          <Text variant="title" as="h3">
            Desarrollador de software con experiencia en proyectos reales de
            producción.
          </Text>

          <Text variant="body" color="muted">
            He trabajado en equipos multidisciplinarios bajo metodologías ágiles
            (Scrum) con Azure DevOps, alineando entregables de UI junto a diseño
            gráfico y backend. Me caracterizo por la responsabilidad, la
            comunicación clara y la capacidad de aprender rápido para entregar
            soluciones útiles.
          </Text>

          <Text variant="body" color="muted">
            Experiencia construyendo módulos frontend reutilizables con React.js
            y TypeScript, optimizando vistas pesadas con lazy loading y
            Suspense, e integrando APIs REST, servicios de IA (AWS Textract) y
            tecnologías Web3.
          </Text>

          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-5">
            <Text variant="caption" color="purple" uppercase>
              IDIOMAS
            </Text>
            <Text variant="body-sm" as="span">
              Español — Nativo
            </Text>
            <Text variant="body-sm" as="span">
              Inglés — Lectura técnica y comprensión de documentación
            </Text>
          </div>
        </div>
      </div>
    </Section>
  );
}
