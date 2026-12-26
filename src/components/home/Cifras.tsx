import Image from "next/image";
import { AlVer } from "@/app/lanzalo/AlVer";
import { logos } from "@/components/CompanyLogos";
import { CAPACITACIONES, EMPRESAS, PERSONAS_FORMADAS } from "./datos";
import { contenedor, m } from "./estilos";

// Estos tres vienen sobre un fondo sólido: en silueta serían un rectángulo.
const CON_FONDO = ["GYS", "IPG Mediabrands", "La Positiva"];

function Pista({ oculta = false }: { oculta?: boolean }) {
  return (
    <ul
      aria-hidden={oculta || undefined}
      className="flex shrink-0 items-center gap-14 pr-14"
    >
      {logos.map((logo) => (
        <li key={logo.alt} className="shrink-0">
          <Image
            src={logo.src}
            alt={oculta ? "" : logo.alt}
            width={140}
            height={48}
            className={`h-11 w-auto max-w-[9rem] object-contain ${CON_FONDO.includes(logo.alt) ? "opacity-80 mix-blend-multiply grayscale" : "opacity-75 brightness-0"}`}
          />
        </li>
      ))}
    </ul>
  );
}

export function Cifras() {
  return (
    <section aria-label="Resultados" className="bg-white">
      <div
        className={`${contenedor} grid grid-cols-1 gap-14 py-20 lg:grid-cols-[1.5fr_1fr] lg:gap-20 lg:py-24`}
      >
        <div>
          <AlVer>
            <div aria-hidden className="hm-puntos hm-barrido" />
          </AlVer>
          <p className="mt-7 flex flex-wrap items-end gap-x-5 gap-y-2">
            <strong className="text-7xl font-extrabold leading-[0.85] tracking-tight sm:text-8xl">
              +{PERSONAS_FORMADAS.toLocaleString("en-US")}
            </strong>
            <span className="text-xl font-bold leading-snug">
              personas formadas en IA.
              <br />
              Cada punto es una.
            </span>
          </p>
        </div>

        <dl className="grid grid-cols-1 content-center gap-9 sm:grid-cols-2 lg:grid-cols-1">
          <div className="flex flex-col-reverse">
            <dt className="mt-3 text-lg">
              <AlVer>
                <span aria-hidden className="mb-3 flex flex-wrap gap-1">
                  {Array.from({ length: CAPACITACIONES }, (_, i) => (
                    <span
                      key={i}
                      style={m(0.2 + i * 0.04)}
                      className="hm-aparece h-2.5 w-2.5 rounded-[3px] bg-primary-400"
                    />
                  ))}
                </span>
              </AlVer>
              capacitaciones en inteligencia artificial dictadas
            </dt>
            <dd className="text-6xl font-extrabold leading-none tracking-tight sm:text-7xl">
              +{CAPACITACIONES}
            </dd>
          </div>
          <div className="flex flex-col-reverse">
            <dt className="mt-2 text-lg">
              empresas donde trabajan las personas que formamos
            </dt>
            <dd className="text-6xl font-extrabold leading-none tracking-tight sm:text-7xl">
              +{EMPRESAS}
            </dd>
          </div>
        </dl>
      </div>

      <div className="hm-ventana overflow-hidden pb-20 lg:pb-24">
        <div className="hm-pista flex w-max">
          <Pista />
          <Pista oculta />
        </div>
      </div>
    </section>
  );
}
