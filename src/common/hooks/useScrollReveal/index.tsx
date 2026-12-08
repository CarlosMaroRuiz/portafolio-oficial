import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const REVEAL_SELECTOR = "[data-reveal]";
const REVEAL_DURATION = 0.8;
const REVEAL_OFFSET_Y = 44;
const REVEAL_STAGGER = 0.1;
const REVEAL_START = "top 85%";

/**
 * Cascada editorial: cada bloque marcado con `data-reveal` entra en pantalla y
 * sus hijos directos aparecen escalonados, en orden de lectura, como una página
 * que se compone. Los bloques con un solo hijo se animan completos.
 * Con `prefers-reduced-motion` no se registra ninguna animación.
 */
export function useScrollReveal(): void {
  useLayoutEffect(() => {
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return;

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(REVEAL_SELECTOR).forEach((element) => {
        const children = Array.from(element.children);
        const targets = children.length > 1 ? children : element;

        gsap.fromTo(
          targets,
          { opacity: 0, y: REVEAL_OFFSET_Y },
          {
            opacity: 1,
            y: 0,
            duration: REVEAL_DURATION,
            stagger: REVEAL_STAGGER,
            ease: "power4.out",
            clearProps: "opacity,transform",
            scrollTrigger: {
              trigger: element,
              start: REVEAL_START,
              once: true,
            },
          }
        );
      });
    });

    return () => {
      context.revert();
    };
  }, []);
}
