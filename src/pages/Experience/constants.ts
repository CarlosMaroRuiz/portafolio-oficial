import type { ExperienceItem } from "./type";

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    index: "[ 01 ]",
    period: "ENE 2026 — NOV 2026",
    company: "ABHRILSOFT",
    location: "México",
    role: "Desarrollador Frontend",
    highlights: [
      "Adopción de lógica de negocio para tropicalizar una aplicación multitenant de RH a otro país, centralizando reglas en un módulo reutilizable con React.js y TypeScript.",
      "Mantenimiento y construcción de nuevos módulos frontend; implementación de lazy loading y Suspense en vistas pesadas, reduciendo el tamaño del bundle y mejorando el tiempo de carga.",
      "Trabajo en sprints gestionados con Azure DevOps en coordinación con diseño gráfico y backend.",
    ],
    tech: "React.js · TypeScript · Vite · SCSS · Kendo React · MUI · Docker",
  },
  {
    index: "[ 02 ]",
    period: "ABR 2024 — MAY 2024",
    company: "IMA CHIAPAS",
    location: "Chiapas, México",
    role: "Desarrollador Frontend (Prácticas Profesionales)",
    highlights: [
      "Colaboración desde cero en el frontend de un ERP para restaurantes con React.js y TypeScript en diversos módulos del sistema.",
      "Implementación de interfaces 100% responsivas con Tailwind CSS y Flowbite, y creación de una biblioteca de componentes reutilizables.",
    ],
  },
  {
    index: "[ 03 ]",
    period: "AGO 2023 — SEP 2023",
    company: "HIGHTECH",
    location: "México",
    role: "Desarrollador Frontend (Prácticas Profesionales)",
    highlights: [
      "Desarrollo de componentes UI reutilizables con React.js y Tailwind CSS integrados al sistema existente.",
      "Colaboración con backend en la integración de APIs REST, acortando el ciclo de feedback entre áreas.",
    ],
  },
];
