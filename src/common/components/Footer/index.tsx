import Text from "../Text";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg py-6">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col items-start justify-between gap-3 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-12 xl:px-16">
        <a
          href="#"
          className="font-display text-lg tracking-tight text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple"
          aria-label="Volver al inicio"
        >
          CMRP<span className="text-purple">_</span>
        </a>

        <Text variant="caption" color="subtle" uppercase>
          CARLOS MARIO RUIZ PINACHO · DESARROLLADOR DE SOFTWARE
        </Text>

        <Text variant="caption" color="purple" uppercase>
          PORTAFOLIO / 2026
        </Text>
      </div>
    </footer>
  );
}
