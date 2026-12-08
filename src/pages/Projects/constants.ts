import type { ProjectCardItem } from "./type";

export const MEDIA_FRAME_CLASSES =
  "aspect-[16/9] w-full overflow-hidden border-y border-border bg-bg";

export const MEDIA_CONTENT_CLASSES =
  "h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100";

export const PROJECTS_DATA: ProjectCardItem[] = [
  {
    number: "01",
    caseLabel: "WEB3 / BLOCKCHAIN",
    status: "[ 1ER LUGAR · ITAM 2024 ]",
    title: "Monogatari",
    description:
      "Frontend de plataforma blockchain que combina manga con NFTs y contratos inteligentes, ganando entre más de 30 equipos. Incluye capa de abstracción web3-to-web2 en React.js para usuarios sin wallet.",
    footerLabel: "REACT.JS · WEB3 · SMART CONTRACTS",
    video: {
      webm: "/projects/Monogatari.webm",
      mp4: "/projects/Monogatari.mp4",
      poster: "/projects/Monogatari-poster.webp",
    },
    imageAlt: "Vista previa animada de la plataforma Web3 Monogatari",
    theme: "sage",
  },
  {
    number: "02",
    caseLabel: "EDTECH / SEP CHIAPAS",
    status: "[ PRODUCCIÓN ]",
    title: "AprendIA",
    description:
      "Dashboard administrativo en React.js para gestión de usuarios y contenidos en plataforma educativa para personas sordas, usado por docentes y coordinadores, más apoyo en integración Angular.",
    footerLabel: "APRENDIA.UPCHIAPAS.EDU.MX",
    href: "https://aprendia.upchiapas.edu.mx",
    image: "/projects/aprendia.webp",
    imageAlt: "Captura del dashboard administrativo de AprendIA",
    theme: "dark",
  },
  {
    number: "03",
    caseLabel: "EDTECH / WEB APP",
    status: "[ EN LÍNEA ]",
    title: "Wordie",
    description:
      "Aplicación web interactiva para aprender inglés con módulos de gramática, vocabulario, historias, frases, fonética y juegos.",
    footerLabel: "WORDIE-BETA.VERCEL.APP",
    href: "https://wordie-beta.vercel.app",
    theme: "lavender",
  },
  {
    number: "04",
    caseLabel: "CLOUD / OCR",
    status: "[ FLECHA AMARILLA ]",
    title: "Facturación Centralizada",
    description:
      "Sistema OCR con AWS Textract para extracción automática de datos de facturas; frontend en Angular y backend en FastAPI sobre AWS.",
    footerLabel: "ANGULAR · FASTAPI · AWS TEXTRACT",
    image: "/projects/flecha-amarilla.webp",
    imageAlt: "Captura del sistema de facturación centralizada con OCR",
    theme: "sage",
  },
];

export const THEME_STYLES = {
  sage: {
    top: "bg-sage text-ink",
    numberColor: "ink" as const,
    statusColor: "purple" as const,
    caseColor: "subtle" as const,
  },
  dark: {
    top: "bg-ink text-surface",
    numberColor: "lime" as const,
    statusColor: "lime" as const,
    caseColor: "subtle" as const,
  },
  lavender: {
    top: "bg-purple-soft text-ink",
    numberColor: "ink" as const,
    statusColor: "purple" as const,
    caseColor: "subtle" as const,
  },
};
