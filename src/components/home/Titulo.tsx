"use client";
import { useState } from "react";

// Titulares en evaluación. El primero es el que se publica; en la vista previa
// aparecen botones para compararlos. Al elegir uno, se deja solo ese.
const TITULOS: [antes: string, marcado: string, despues: string][] = [
  ["Lleva la IA a ", "cada área", " de tu empresa"],
  ["Tu equipo, listo para ", "trabajar con IA", ""],
  ["Que tu equipo use la IA ", "de verdad", ""],
  ["Capacita a tu empresa en IA con un instructor ", "certificado", ""],
];

export function Titulo({ comparar }: { comparar: boolean }) {
  const [i, setI] = useState(0);
  const [antes, marcado, despues] = TITULOS[i];
  return (
    <>
      <h1 className="text-[2.6rem] font-extrabold leading-[1.1] tracking-tight text-balance sm:text-6xl xl:text-7xl xl:leading-[1.1]">
        {antes}
        <span className="inline-block whitespace-nowrap rounded-md bg-primary-400 px-2 pb-[0.06em] leading-none">
          {marcado}
        </span>
        {despues}
      </h1>
      {comparar && (
        <div className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-lg border-2 border-dashed border-[#171717]/40 p-2 text-sm">
          <span className="px-1 font-bold">Probar título (solo aquí):</span>
          {TITULOS.map((t, n) => (
            <button
              key={t[0]}
              type="button"
              aria-pressed={n === i}
              onClick={() => setI(n)}
              className={`h-9 w-9 cursor-pointer rounded-full border-2 border-[#171717] font-bold ${n === i ? "bg-[#171717] text-white" : "bg-white"}`}
            >
              {n + 1}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
