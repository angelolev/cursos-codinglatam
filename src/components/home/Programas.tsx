import { Bot, Check, Plus, Workflow } from "lucide-react";
import { AlVer } from "@/app/lanzalo/AlVer";
import { PROGRAMAS, type Programa } from "./datos";
import { contenedor, enlace, foco, h2, m } from "./estilos";

/** La duración, dibujada: un bloque por hora, o una barra por mes. */
function Duracion({ horas, meses }: Programa) {
  return (
    <AlVer>
      <span aria-hidden className="flex max-w-[23rem] flex-wrap gap-1">
        {horas
          ? Array.from({ length: horas }, (_, i) => (
              <span
                key={i}
                style={m(0.1 + i * 0.05)}
                className="hm-aparece h-5 w-2.5 rounded-sm bg-[#171717] sm:w-3.5"
              />
            ))
          : Array.from({ length: meses ?? 0 }, (_, i) => (
              <span
                key={i}
                style={m(0.1 + i * 0.25)}
                className="hm-crece-x flex h-5 w-[4.75rem] items-center rounded-sm border-2 border-[#171717] sm:w-24"
              >
                <span className="h-full w-3 bg-[#171717]" />
              </span>
            ))}
      </span>
    </AlVer>
  );
}

export function Programas() {
  return (
    <section id="programas" className="scroll-mt-16 bg-white">
      <div className={`${contenedor} py-16 lg:py-28`}>
        <h2 className={h2}>De una charla a tres meses contigo</h2>
        <p className="mt-4 max-w-[60ch] text-lg text-[#4a4a4a]">
          Cada bloque es una hora en vivo. Todos se dictan solo para tu equipo,
          con sus propios casos.
        </p>

        <div className="mt-10 border-t-2 border-[#171717]">
          {PROGRAMAS.map((p, i) => (
            <details
              key={p.nombre}
              open={i === 1}
              className="hm-abre group border-b border-[#171717]/20 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary
                className={`grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-6 gap-y-4 py-6 lg:grid-cols-[1.25fr_1fr_6rem_auto] lg:py-7 ${foco}`}
              >
                <span>
                  <span className="block text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                    {p.nombre}
                  </span>
                  <span className="mt-1 block text-base text-[#4a4a4a]">
                    {p.para}
                  </span>
                </span>
                <span className="col-span-2 row-start-2 flex items-center gap-4 lg:contents">
                  <Duracion {...p} />
                  <span className="shrink-0 text-lg font-bold">
                    {p.horas ? `${p.horas} horas` : `${p.meses} meses`}
                  </span>
                </span>
                <Plus className="col-start-2 row-start-1 h-7 w-7 transition-transform duration-200 group-open:rotate-45 lg:col-start-4" />
              </summary>
              <div className="grid grid-cols-1 gap-x-10 gap-y-6 pb-8 lg:grid-cols-[1.25fr_1fr_6rem_1.75rem]">
                <ul className="space-y-2.5 text-lg">
                  {p.puntos.map((t) => (
                    <li key={t} className="flex gap-3">
                      <Check
                        className="mt-1.5 h-4 w-4 shrink-0"
                        strokeWidth={3.5}
                      />
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="text-lg lg:col-span-2">
                  Tu equipo termina con:
                  <strong className="mt-1 block text-xl font-extrabold leading-snug text-balance">
                    {p.resultado}
                  </strong>
                </p>
              </div>
            </details>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-6 lg:grid-cols-[1fr_1.6fr]">
          <h3 className="text-2xl font-extrabold leading-tight text-balance">
            ¿Prefieres que lo construyamos nosotros?
          </h3>
          <div>
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <li>
                <Bot className="h-8 w-8" />
                <p className="mt-3 text-lg font-bold">Agentes a medida</p>
                <p className="text-base text-[#4a4a4a]">
                  Asistentes que leen tus documentos, atienden consultas y
                  preparan reportes.
                </p>
              </li>
              <li>
                <Workflow className="h-8 w-8" />
                <p className="mt-3 text-lg font-bold">Automatización</p>
                <p className="text-base text-[#4a4a4a]">
                  Un proceso repetitivo tuyo, funcionando de punta a punta y
                  medido antes y después.
                </p>
              </li>
            </ul>
            <a
              href="#contacto"
              className={`mt-6 inline-block text-lg ${enlace}`}
            >
              Cuéntanos qué proceso es
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
