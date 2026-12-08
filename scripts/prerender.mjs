/**
 * Prerender del portafolio.
 *
 * Renderiza <App /> a HTML estático y lo inyecta en dist/index.html, de modo
 * que el contenido llegue en el primer byte en lugar de depender del JS.
 * Se ejecuta después de `vite build`.
 */
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import React from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const indexPath = path.join(root, "dist", "index.html");
const PLACEHOLDER = '<div id="root"></div>';

const vite = await createServer({
  root,
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});

let markup;
try {
  const { default: App } = await vite.ssrLoadModule("/src/App.tsx");
  markup = renderToString(React.createElement(App));
} finally {
  await vite.close();
}

const html = await readFile(indexPath, "utf8");

if (!html.includes(PLACEHOLDER)) {
  throw new Error(
    `No se encontró ${PLACEHOLDER} en dist/index.html. ` +
      "¿Se cambió el contenedor en index.html?"
  );
}

if (markup.length < 2000) {
  throw new Error(
    `El HTML renderizado es sospechosamente corto (${markup.length} caracteres).`
  );
}

// Si React aborta un límite (p. ej. por Suspense), inyecta un <template
// data-msg> con el stack trace: rutas locales del disco dentro del HTML público.
const LEAKS = [
  ["data-msg=", "React abortó un límite y dejó un mensaje de error en el HTML"],
  ["data-stck=", "React dejó un stack trace en el HTML"],
  ["/src/", "Se filtró una ruta del código fuente"],
  ["C:/", "Se filtró una ruta absoluta de Windows"],
];

for (const [needle, reason] of LEAKS) {
  if (markup.includes(needle)) {
    throw new Error(`Prerender abortado: ${reason} (encontrado "${needle}").`);
  }
}

await writeFile(indexPath, html.replace(PLACEHOLDER, `<div id="root">${markup}</div>`), "utf8");

const sections = (markup.match(/<section/g) ?? []).length;
const headings = (markup.match(/<h[12][\s>]/g) ?? []).length;
const words = markup
  .replace(/<[^>]+>/g, " ")
  .split(/\s+/)
  .filter(Boolean).length;

console.log(
  `prerender: ${markup.length.toLocaleString("es-MX")} caracteres · ` +
    `${sections} secciones · ${headings} encabezados · ${words} palabras`
);
