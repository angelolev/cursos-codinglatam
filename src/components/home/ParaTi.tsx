import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import {
  FECHA_INICIO,
  PROMO_LABEL,
  PROMO_PRICE_PEN,
  REGULAR_PRICE_PEN,
} from "@/app/claude/config";
import { contenedor, foco, h2 } from "./estilos";

// Grupos abiertos: para profesionales independientes o para quien se suma
// desde una empresa. `hasta` retira la fila cuando el grupo ya empezó. El
// precio y la fecha de "Claude de 0 a 100" salen de la configuración de /claude.
const OTROS = [
  {
    nombre: "Lánzalo",
    texto:
      "De la idea a un producto creado con inteligencia artificial en 5 días",
    cuando: "4 al 8 de enero",
    href: "/lanzalo",
    hasta: "2027-01-04T23:59:00-05:00",
  },
  {
    nombre: "Claude Code",
    texto: "Programa intensivo para desarrolladores",
    cuando: "Febrero de 2027",
    href: "/claude-code",
    hasta: null,
  },
  {
    nombre: "Cursos, proyectos y guías",
    texto: "Para aprender a tu ritmo",
    cuando: "Cuando quieras",
    href: "/aprende",
    hasta: null,
  },
];

const INCLUYE = [
  "8 clases en vivo de 2 horas",
  "Martes y jueves, de 8 a 10 p.m.",
  "Clases grabadas y grupo privado",
  "Certificado de Coding Latam",
];

export function ParaTi() {
  const ahora = new Date();
  return (
    <section id="cursos" className="scroll-mt-16 bg-white">
      <div className={`${contenedor} py-16 lg:py-28`}>
        <p className="text-lg font-bold text-[#4a4a4a]">Para profesionales</p>
        <h2 className={`mt-2 ${h2}`}>Súmate a un grupo abierto</h2>
        <p className="mt-4 max-w-[56ch] text-lg text-[#4a4a4a]">
          Si trabajas por tu cuenta, o en una empresa y quieres empezar tú
          primero, aprendes en vivo con personas de distintos rubros.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <article className="rounded-3xl bg-primary-400 p-6 sm:p-10">
            <h3 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Claude de 0 a 100
            </h3>
            <p className="mt-3 max-w-[40ch] text-xl">
              Usa Claude en tu trabajo de todos los días, sin saber programar.
            </p>
            <ul className="mt-7 grid grid-cols-1 gap-x-6 gap-y-3 text-lg font-bold sm:grid-cols-2">
              {INCLUYE.map((t) => (
                <li key={t} className="flex gap-3">
                  <Check className="mt-1 h-5 w-5 shrink-0" strokeWidth={3.5} />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-end justify-between gap-6 border-t-2 border-[#171717] pt-6">
              <p className="text-lg">
                Empieza el <strong>{FECHA_INICIO}</strong>
                <strong className="block text-4xl font-extrabold leading-tight">
                  {PROMO_PRICE_PEN}
                </strong>
                <span>
                  {PROMO_LABEL}, antes{" "}
                  <s className="decoration-2">{REGULAR_PRICE_PEN}</s>
                </span>
              </p>
              <Link
                href="/claude"
                className={`group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#171717] px-7 py-4 text-lg font-bold text-white transition hover:bg-[#3d3d3d] active:scale-[0.98] sm:w-auto ${foco}`}
              >
                Ver el curso
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </article>

          <ul className="self-center border-t-2 border-[#171717]">
            {OTROS.filter((c) => !c.hasta || ahora < new Date(c.hasta)).map(
              (c) => (
                <li key={c.href} className="border-b border-[#171717]/20">
                  <Link
                    href={c.href}
                    className={`group flex items-center justify-between gap-6 py-6 ${foco}`}
                  >
                    <span>
                      <span className="block text-2xl font-extrabold leading-snug decoration-primary-400 decoration-4 underline-offset-4 group-hover:underline">
                        {c.nombre}
                      </span>
                      <span className="block text-lg text-[#4a4a4a]">
                        {c.texto}
                      </span>
                      <span className="mt-1 block text-base font-bold">
                        {c.cuando}
                      </span>
                    </span>
                    <ArrowRight className="h-6 w-6 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </li>
              ),
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
