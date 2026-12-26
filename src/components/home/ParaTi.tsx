import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FECHA_INICIO as INICIO_CLAUDE } from "@/app/claude/config";
import { contenedor, foco, h2 } from "./estilos";

// Los cursos abiertos para personas. `hasta` retira la fila cuando el grupo ya
// empezó; al abrir una nueva edición se actualizan aquí la fecha y `hasta`.
const CURSOS = [
  {
    nombre: "Lánzalo",
    texto: "Tu idea, publicada en internet en 5 clases",
    cuando: "4 al 8 de enero",
    href: "/lanzalo",
    hasta: "2027-01-04T23:59:00-05:00",
  },
  {
    nombre: "Claude de 0 a 100",
    texto: "8 clases para usar Claude en tu trabajo, sin programar",
    cuando: `Desde el ${INICIO_CLAUDE}`,
    href: "/claude",
    hasta: "2027-01-14T23:59:00-05:00",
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

export function ParaTi() {
  const ahora = new Date();
  return (
    <section id="cursos" className="scroll-mt-16">
      <div
        className={`${contenedor} grid grid-cols-1 gap-10 py-20 lg:grid-cols-[1fr_1.8fr] lg:py-28`}
      >
        <div>
          <h2 className={h2}>¿El curso es para ti?</h2>
          <p className="mt-4 max-w-[34ch] text-lg text-[#4a4a4a]">
            También tenemos grupos abiertos para personas y desarrolladores.
          </p>
        </div>
        <ul className="border-t-2 border-[#171717]">
          {CURSOS.filter((c) => !c.hasta || ahora < new Date(c.hasta)).map(
            (c) => (
              <li key={c.href} className="border-b border-[#171717]/20">
                <Link
                  href={c.href}
                  className={`group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 sm:grid-cols-[1fr_10rem_auto] ${foco}`}
                >
                  <span>
                    <span className="block text-xl font-extrabold leading-snug decoration-primary-400 decoration-4 underline-offset-4 group-hover:underline sm:text-2xl">
                      {c.nombre}
                    </span>
                    <span className="block text-base text-[#4a4a4a]">
                      {c.texto}
                    </span>
                  </span>
                  <span className="row-start-2 text-base font-bold sm:row-start-auto">
                    {c.cuando}
                  </span>
                  <ArrowRight className="col-start-2 row-start-1 h-6 w-6 transition-transform duration-200 group-hover:translate-x-1 sm:col-start-3" />
                </Link>
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  );
}
