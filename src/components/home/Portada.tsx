"use client";
import { useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarDays,
  UserRound,
} from "lucide-react";
import { CALENDAR_URL } from "./constants";
import { boton, botonLinea, foco } from "./estilos";

// La página habla a dos públicos. Aquí cada uno elige el suyo y cambian el
// título, el texto y a dónde llevan los botones.

const PUBLICOS = [
  {
    nombre: "Para mi equipo",
    Icono: Building2,
    antes: "Que tu equipo use la IA ",
    marcado: "de verdad",
    texto:
      "Capacitación en Claude hecha para tu empresa: áreas de negocio o desarrollo, en vivo, remota o presencial.",
    accion: { texto: "Agendar una llamada", href: CALENDAR_URL },
    otra: { texto: "Ver programas", href: "#programas" },
  },
  {
    nombre: "Para mí",
    Icono: UserRound,
    antes: "Usa la IA ",
    marcado: "de verdad",
    despues: " en tu trabajo",
    texto:
      "Cursos de Claude en vivo y en grupo, para profesionales independientes y para quien quiere avanzar por su cuenta.",
    accion: { texto: "Ver los próximos grupos", href: "#cursos" },
    otra: { texto: "Quién enseña", href: "#certificacion" },
  },
];

export function Portada() {
  const [i, setI] = useState(0);
  const { antes, marcado, despues, texto, accion, otra } = PUBLICOS[i];
  const externo = accion.href.startsWith("http");
  return (
    <div className="min-w-0">
      <div
        role="group"
        aria-label="¿Para quién buscas capacitación?"
        className="inline-grid grid-cols-2 rounded-xl border-2 border-[#171717] bg-white p-1"
      >
        {PUBLICOS.map(({ nombre, Icono }, n) => (
          <button
            key={nombre}
            type="button"
            aria-pressed={n === i}
            onClick={() => setI(n)}
            className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg px-3 text-base font-bold transition-colors sm:px-5 ${foco} ${n === i ? "bg-[#171717] text-white" : "hover:bg-[#f6f1e7]"}`}
          >
            <Icono className="h-5 w-5 shrink-0" />
            {nombre}
          </button>
        ))}
      </div>

      <div key={i} className="hm-sube">
        {/* Altos reservados: al cambiar de público el resto no se mueve. */}
        <h1 className="mt-7 min-h-[3.3em] text-[2.6rem] font-extrabold leading-[1.1] tracking-tight text-balance sm:min-h-[2.2em] sm:text-6xl lg:min-h-[3.3em] xl:text-7xl xl:leading-[1.1]">
          {antes}
          <span className="inline-block whitespace-nowrap rounded-md bg-primary-400 px-2 pb-[0.06em] leading-none">
            {marcado}
          </span>
          {despues}
        </h1>
        <p className="mt-6 min-h-[4lh] max-w-[42ch] text-pretty text-xl leading-relaxed text-[#4a4a4a] sm:min-h-[3lh]">
          {texto}
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={accion.href}
            {...(externo && { target: "_blank", rel: "noopener noreferrer" })}
            className={boton}
          >
            {externo && <CalendarDays className="h-5 w-5" />}
            {accion.texto}
            <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
          <a href={otra.href} className={botonLinea}>
            {otra.texto}
          </a>
        </div>
      </div>

      <a
        href="#certificacion"
        className={`mt-7 inline-flex items-center gap-2 text-lg font-bold ${foco}`}
      >
        <BadgeCheck className="h-6 w-6 fill-primary-400" />
        Instructor certificado por Anthropic
      </a>
    </div>
  );
}
