import Button from "../../common/components/Button";
import HeroBlocks from "../../common/components/HeroBlocks";
import SectionTag from "../../common/components/SectionTag";
import Text from "../../common/components/Text";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto flex w-full max-w-[1600px] flex-1 items-center px-5 py-8 sm:px-8 sm:py-10 lg:px-12 xl:px-16"
    >
      <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col items-start gap-5 lg:col-span-6" data-reveal>
          <SectionTag index="00" label="CARLOS MARIO RUIZ PINACHO" />

          <Text id="hero-heading" variant="display-xl" as="h1">
            Desarrollador de software
          </Text>

          <Text variant="body" color="muted" className="max-w-lg">
            Desarrollador de software con experiencia en proyectos reales
          </Text>

          <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <Button href="#proyectos" size="md">
              Explorar proyectos
            </Button>
            <Button href="#experiencia" variant="secondary" size="md">
              Ver currículum
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6" data-reveal>
          <HeroBlocks className="h-[280px] w-full sm:h-[360px] lg:h-[420px] xl:h-[460px]" />
        </div>
      </div>
    </section>
  );
}
