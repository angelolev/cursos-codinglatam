import Image from "next/image";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Network,
} from "lucide-react";
import angeloImage from "@/assets/angelo-devfest.jpg";
import { CREDLY_URL } from "./datos";
import { contenedor, foco } from "./estilos";

// El diferencial. Dos hechos distintos y cada uno con sus palabras: la persona
// está certificada por Anthropic (la certificación es individual) y la empresa
// es miembro del Claude Partner Network. Sin logos ni insignias de Anthropic.

const HECHOS = [
  {
    Icono: Network,
    dato: "Miembros del Claude Partner Network",
    detalle: "Coding Latam es parte de la red de partners de Anthropic",
  },
  {
    Icono: BriefcaseBusiness,
    dato: "Ingeniero de software desde 2016",
    detalle: "Enseña lo que usa todos los días en su trabajo",
  },
  {
    Icono: Building2,
    dato: "Programas dentro de empresas",
    detalle: "Como Enotria y Coinrefri",
  },
];

export function Certificacion() {
  return (
    <section
      id="certificacion"
      className="scroll-mt-16 bg-[#171717] text-white [&_:focus-visible]:outline-white"
    >
      <div className={`${contenedor} py-16 lg:py-28`}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.45fr_1fr] lg:gap-20">
          <div>
            <h2 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-balance sm:text-6xl xl:text-7xl">
              Tu equipo aprende con un instructor{" "}
              <span className="text-primary-400">
                certificado por Anthropic
              </span>
            </h2>
            <p className="mt-7 max-w-[46ch] text-xl leading-relaxed text-white/80">
              Angelo Leva aprobó la certificación oficial{" "}
              <strong className="text-white">
                Claude Certified Associate, nivel Foundations
              </strong>
              , de la empresa que crea Claude.
            </p>
            <a
              href={CREDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`group mt-8 inline-flex items-center gap-2 rounded-lg bg-primary-400 px-7 py-4 text-lg font-bold text-[#171717] transition hover:bg-white active:scale-[0.98] ${foco}`}
            >
              Compruébalo en Credly
              <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[17rem] sm:max-w-sm">
            <svg
              aria-hidden
              viewBox="0 0 400 400"
              className="hm-anillo absolute inset-0 h-full w-full"
            >
              <defs>
                <path
                  id="hm-aro"
                  d="M200 200m-174 0a174 174 0 1 1 348 0a174 174 0 1 1 -348 0"
                />
              </defs>
              <circle
                cx="200"
                cy="200"
                r="180"
                fill="none"
                stroke="#ecb033"
                strokeWidth="38"
              />
              <text
                fill="#171717"
                fontSize="21"
                fontWeight="800"
                letterSpacing="1"
              >
                <textPath
                  href="#hm-aro"
                  textLength="1090"
                  lengthAdjust="spacing"
                >
                  Instructor certificado · Sesiones a tu medida · Remoto o
                  presencial · Todo el Perú ·
                </textPath>
              </text>
            </svg>
            <Image
              src={angeloImage}
              alt="Angelo Leva dando una charla"
              placeholder="blur"
              sizes="(min-width: 640px) 320px, 240px"
              className="absolute inset-[11%] h-[78%] w-[78%] rounded-full object-cover object-[50%_18%]"
            />
          </div>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-8 border-t-2 border-white/25 pt-10 md:grid-cols-3 lg:mt-20">
          {HECHOS.map(({ Icono, dato, detalle }) => (
            <li key={dato}>
              <Icono className="h-8 w-8 text-primary-400" />
              <p className="mt-4 text-xl font-extrabold leading-snug">{dato}</p>
              <p className="mt-1 max-w-[34ch] text-lg text-white/75">
                {detalle}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
