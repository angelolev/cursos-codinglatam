import { Check, HeartHandshake, Presentation } from "lucide-react";
import { AlVer } from "@/app/lanzalo/AlVer";
import { IrACotizar } from "./IrACotizar";
import { PorArea } from "./PorArea";
import { CALENDAR_URL } from "./constants";
import { contenedor, enlace, h2, m } from "./estilos";

/** La duración, dibujada: un bloque por hora en vivo. */
function Horas({ total, clase }: { total: number; clase: string }) {
  return (
    <AlVer>
      <p className="text-lg font-bold">
        <span className="text-3xl font-extrabold">{total} horas</span> en vivo
      </p>
      <span aria-hidden className="mt-3 flex flex-wrap gap-1">
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            style={m(0.1 + i * 0.05)}
            className={`hm-aparece h-5 w-2.5 rounded-sm sm:w-3.5 ${clase}`}
          />
        ))}
      </span>
    </AlVer>
  );
}

// Líneas de un cambio de código: sangría, ancho y si es nueva.
const LINEAS: [number, number, boolean][] = [
  [0, 46, false],
  [6, 62, false],
  [6, 74, true],
  [12, 50, true],
  [6, 38, true],
  [0, 20, false],
];

/** Un cambio propuesto por el agente, línea por línea. */
function Codigo() {
  return (
    <AlVer>
      <div aria-hidden className="rounded-2xl bg-white/10 p-5">
        <div className="space-y-2.5">
          {LINEAS.map(([sangria, ancho, nueva], i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="w-3 text-base font-extrabold leading-none text-primary-400">
                {nueva ? "+" : ""}
              </span>
              <span
                style={{
                  ...m(0.2 + i * 0.18),
                  marginLeft: `${sangria}%`,
                  width: `${ancho}%`,
                }}
                className={`hm-crece-x h-3 rounded-full ${nueva ? "bg-primary-400" : "bg-white/30"}`}
              />
            </div>
          ))}
        </div>
        <p
          style={m(1.5)}
          className="hm-aparece mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-base font-extrabold text-[#171717]"
        >
          <Check className="h-4 w-4" strokeWidth={4} />
          Plan y pruebas revisados
        </p>
      </div>
    </AlVer>
  );
}

const TEMAS_TI = [
  "Usar Claude Code en el trabajo diario del equipo",
  "Pedir un plan y revisarlo antes de cambiar código",
  "Escribir pruebas, documentación y cuidar la seguridad",
];

export function Programas() {
  return (
    <section id="programas" className="scroll-mt-16">
      <div className={`${contenedor} py-16 lg:py-28`}>
        <p className="text-lg font-bold text-[#4a4a4a]">Para empresas</p>
        <h2 className={`mt-2 ${h2}`}>¿A qué equipo quieres capacitar?</h2>
        <p className="mt-4 max-w-[56ch] text-lg text-[#4a4a4a]">
          Dos programas, según el trabajo de cada persona. Los dos se dictan
          solo para tu empresa, con tus propios casos.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:mt-12 lg:grid-cols-2">
          <article className="flex flex-col rounded-3xl bg-white p-6 sm:p-10">
            <h3 className="text-3xl font-extrabold leading-tight tracking-tight text-balance sm:text-4xl">
              IA para áreas de negocio
            </h3>
            <p className="mb-7 mt-3 text-lg text-[#4a4a4a]">
              Para personas que no programan. Elige un área y mira qué aprende a
              hacer:
            </p>
            <PorArea />
            <div className="mt-auto border-t-2 border-[#171717]/15 pt-7">
              <Horas total={8} clase="bg-[#171717]" />
              <p className="mt-4 text-lg">
                Hasta 20 personas por grupo. Cada una termina con{" "}
                <strong>su propio asistente y sus plantillas listas</strong>.
              </p>
              <IrACotizar
                formato="IA para áreas de negocio"
                clase="mt-7 w-full justify-center rounded-lg px-7 py-4 transition active:scale-[0.98] sm:w-auto bg-[#171717] text-white hover:bg-[#3d3d3d]"
              >
                Capacitar a mi área
              </IrACotizar>
            </div>
          </article>

          <article className="flex flex-col rounded-3xl bg-[#171717] p-6 text-white sm:p-10 [&_:focus-visible]:outline-white">
            <h3 className="text-3xl font-extrabold leading-tight tracking-tight text-balance sm:text-4xl">
              Claude Code para desarrollo
            </h3>
            <p className="mb-7 mt-3 text-lg text-white/75">
              Para equipos de software, sistemas y calidad que quieren trabajar
              con un agente de código.
            </p>
            <Codigo />
            <ul className="my-7 space-y-3 text-lg">
              {TEMAS_TI.map((t) => (
                <li key={t} className="flex gap-3">
                  <Check
                    className="mt-1.5 h-4 w-4 shrink-0 text-primary-400"
                    strokeWidth={4}
                  />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-auto border-t-2 border-white/20 pt-7">
              <Horas total={18} clase="bg-primary-400" />
              <p className="mt-4 text-lg text-white/75">
                Hasta 20 personas por grupo. El equipo termina con{" "}
                <strong className="text-white">
                  un flujo de trabajo con IA aplicado a un proyecto real
                </strong>
                .
              </p>
              <IrACotizar
                area="Desarrollo"
                formato="Claude Code para desarrollo"
                clase="mt-7 w-full justify-center rounded-lg px-7 py-4 transition active:scale-[0.98] sm:w-auto bg-primary-400 text-[#171717] hover:bg-white"
              >
                Capacitar a mi equipo
              </IrACotizar>
            </div>
          </article>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-5">
          <li className="flex gap-5 md:px-10">
            <Presentation className="mt-1 h-8 w-8 shrink-0" />
            <div className="text-lg text-[#4a4a4a]">
              <h3 className="text-xl font-extrabold text-[#171717]">
                ¿Gerencia todavía lo está evaluando?
              </h3>
              <p className="mt-1">
                Llega el 2027 y tu empresa no puede quedarse fuera de la IA. Nos
                reunimos con gerencia y le mostramos los beneficios con casos de
                tu sector.
              </p>
              <a
                href={CALENDAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-3 inline-block text-[#171717] ${enlace}`}
              >
                Agendar la reunión
              </a>
            </div>
          </li>
          <li className="flex gap-5 md:px-10">
            <HeartHandshake className="mt-1 h-8 w-8 shrink-0" />
            <div className="text-lg text-[#4a4a4a]">
              <h3 className="text-xl font-extrabold text-[#171717]">
                ¿Tu equipo ya se capacitó?
              </h3>
              <p className="mt-1">
                Seguimos contigo como tu socio estratégico en inteligencia
                artificial, con un programa de seguimiento de 3 meses y una
                sesión al mes.
              </p>
              <IrACotizar
                formato="Seguimiento"
                clase={`mt-3 text-[#171717] ${enlace}`}
              >
                Quiero el seguimiento
              </IrACotizar>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
