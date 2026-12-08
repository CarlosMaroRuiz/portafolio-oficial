import Button from "../Button";
import Text from "../Text";
import { LOCATION_LABEL, NAV_LINKS } from "./constants";
import { useNavbar } from "./useNavbar";

const DESKTOP_LINK_CLASSES =
  "font-mono text-xs uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple motion-reduce:transition-none";

const MOBILE_LINK_CLASSES =
  "block py-1 font-mono text-xs uppercase tracking-[0.14em] text-ink hover:text-purple focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple";

export default function Navbar() {
  const { isOpen, toggleMenu, closeMenu } = useNavbar();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/95 backdrop-blur-sm">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-lime"
      >
        Saltar al contenido principal
      </a>

      <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12 xl:px-16">
        <a
          href="#"
          className="font-display text-2xl tracking-tight text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple"
          aria-label="CMRP — Inicio"
        >
          CMRP<span className="text-purple">_</span>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={DESKTOP_LINK_CLASSES}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-6 md:flex">
          <Text variant="caption" color="subtle" uppercase>
            {LOCATION_LABEL}
          </Text>
          <Button size="sm" href="#contacto">
            Hablemos
          </Button>
        </div>

        <button
          type="button"
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-border bg-surface font-mono text-xs uppercase tracking-widest text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple md:hidden"
        >
          {isOpen ? "Cerrar" : "Menú"}
        </button>
      </div>

      {isOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navegación móvil"
          className="border-t border-border bg-bg px-4 py-5 sm:px-6 md:hidden"
        >
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={closeMenu}
                  className={MOBILE_LINK_CLASSES}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-col gap-4 border-t border-border pt-4">
            <Text variant="caption" color="subtle" uppercase>
              {LOCATION_LABEL}
            </Text>
            <Button size="md" href="#contacto" fullWidth onClick={closeMenu}>
              Hablemos
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
