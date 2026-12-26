import Image from "next/image";
import { Building2, GraduationCap, Presentation } from "lucide-react";
import { logos } from "@/components/CompanyLogos";
import { CAPACITACIONES, EMPRESAS, PERSONAS_FORMADAS } from "./datos";
import { Contador } from "./Contador";
import { contenedor } from "./estilos";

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

const CIFRAS = [
  {
    Icono: GraduationCap,
    valor: PERSONAS_FORMADAS,
    texto: "personas formadas en inteligencia artificial",
  },
  {
    Icono: Presentation,
    valor: CAPACITACIONES,
    texto: "capacitaciones de IA dictadas",
  },
  {
    Icono: Building2,
    valor: EMPRESAS,
    texto: "empresas donde trabajan nuestros alumnos",
  },
];

export function Cifras() {
  return (
    <section aria-label="Coding Latam en cifras" className="bg-white">
      <ul
        className={`${contenedor} grid grid-cols-1 gap-10 py-16 md:grid-cols-[1.35fr_1fr_1fr] md:gap-8 lg:gap-16 lg:py-24`}
      >
        {CIFRAS.map(({ Icono, valor, texto }) => (
          <li key={texto}>
            <Icono className="h-10 w-10" strokeWidth={1.75} />
            <p className="mt-4 text-7xl font-extrabold leading-none tracking-tight lg:text-8xl">
              <Contador hasta={valor} />
            </p>
            <p className="mt-4 max-w-[24ch] border-t-4 border-primary-400 pt-3 text-xl font-bold leading-snug">
              {texto}
            </p>
          </li>
        ))}
      </ul>

      <div className="hm-ventana overflow-hidden pb-16 lg:pb-24">
        <div className="hm-pista flex w-max">
          <Pista />
          <Pista oculta />
        </div>
      </div>
    </section>
  );
}
