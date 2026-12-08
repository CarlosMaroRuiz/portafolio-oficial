import Section from "../../common/components/Section";
import SectionTag from "../../common/components/SectionTag";
import Text from "../../common/components/Text";
import { CONTACT_EMAIL, CONTACT_LINKS, CONTACT_PHONE } from "./constants";

export default function Contact() {
  return (
    <Section
      id="contacto"
      aria-labelledby="contacto-heading"
      bg="lime"
    >
        <div
          className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center"
          data-reveal
        >
          <SectionTag index="07" label="CONTACTO" color="ink" />
          <Text variant="caption" color="ink" uppercase>
            ABIERTO A OPORTUNIDADES EN EQUIPOS Y PROYECTOS
          </Text>
        </div>

        <div
          className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end"
          data-reveal
        >
          <Text
            id="contacto-heading"
            variant="display-xl"
            as="h2"
            className="max-w-xl"
          >
            Conectemos y construyamos.
          </Text>

          <a
            href={`mailto:${CONTACT_EMAIL}`}
            aria-label={`Enviar correo a ${CONTACT_EMAIL}`}
            className="inline-flex h-16 w-16 items-center justify-center font-display text-5xl text-ink transition-transform duration-200 hover:translate-x-1 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink motion-reduce:transition-none"
          >
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div
          className="mt-12 flex flex-col justify-between gap-4 border-t border-ink/25 pt-6 lg:flex-row lg:items-center"
          data-reveal
        >
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-mono text-lg font-semibold tracking-tight text-ink underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink sm:text-xl"
            >
              {CONTACT_EMAIL}
            </a>

            <a
              href={`tel:${CONTACT_PHONE.replace(/[^+\d]/g, "")}`}
              className="font-mono text-sm tracking-tight text-ink/80 underline-offset-4 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              {CONTACT_PHONE}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {CONTACT_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs uppercase tracking-[0.14em] text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                {link.label} ↗
              </a>
            ))}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-mono text-xs uppercase tracking-[0.14em] text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              ESCRÍBEME &gt;
            </a>
          </div>
        </div>
    </Section>
  );
}
