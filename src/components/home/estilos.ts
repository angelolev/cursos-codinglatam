import type { CSSProperties } from "react";

// Clases compartidas por las secciones del inicio (familia visual de /lanzalo).

// 83rem = los 80rem del navbar más el margen lateral (1.5rem por lado).
export const contenedor = "mx-auto w-full max-w-[83rem] px-4 sm:px-6";
export const h2 =
  "text-3xl font-extrabold leading-[1.1] tracking-tight text-balance sm:text-4xl lg:text-5xl";
export const foco =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717]";
export const boton = `group inline-flex items-center justify-center gap-2 rounded-lg bg-[#171717] px-7 py-4 text-lg font-bold text-white transition hover:bg-[#3d3d3d] active:scale-[0.98] ${foco}`;
export const botonLinea = `inline-flex items-center justify-center gap-2 rounded-lg border-2 border-[#171717] px-6 py-3.5 text-lg font-bold transition-colors hover:bg-[#171717] hover:text-white ${foco}`;
export const enlace = `font-bold underline decoration-primary-400 decoration-4 underline-offset-4 ${foco}`;

/** Variables CSS de una animación: retraso y duración, en segundos. */
export const m = (retraso: number, duracion?: number) =>
  ({
    "--d": `${retraso}s`,
    ...(duracion && { "--t": `${duracion}s` }),
  }) as CSSProperties;
