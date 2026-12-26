import Image from "next/image";
import {
  Award,
  BriefcaseBusiness,
  Building2,
  type LucideIcon,
} from "lucide-react";
import angeloImage from "@/assets/angelo-devfest.jpg";
import { contenedor, enlace, h2 } from "./estilos";

const DATOS: { icono: LucideIcon; dato: string; detalle: string }[] = [
  {
    icono: Award,
    dato: "Certificado por Anthropic",
    detalle: "Claude Certified Associate",
  },
  {
    icono: BriefcaseBusiness,
    dato: "Ingeniero desde 2016",
    detalle: "Senior Software Engineer en Tranzact",
  },
  {
    icono: Building2,
    dato: "Programas dentro de empresas",
    detalle: "Como Enotria y Coinrefri",
  },
];

export function Instructor() {
  return (
    <section className="bg-white">
      <div className={`${contenedor} py-16 lg:py-28`}>
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[20rem_1fr] lg:gap-16">
          <Image
            src={angeloImage}
            alt="Angelo Leva dando una charla"
            placeholder="blur"
            sizes="(min-width: 768px) 320px, 100vw"
            className="aspect-[4/5] w-full max-w-xs rounded-2xl object-cover"
          />
          <div>
            <h2 className={`${h2} max-w-[20ch]`}>
              Angelo Leva enseña lo que usa todos los días
            </h2>
            <ul className="mt-8 space-y-5">
              {DATOS.map(({ icono: Icono, dato, detalle }) => (
                <li key={dato} className="flex items-center gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary-400">
                    <Icono className="h-7 w-7" />
                  </span>
                  <span>
                    <span className="block text-xl font-extrabold leading-snug">
                      {dato}
                    </span>
                    <span className="block text-base text-[#4a4a4a]">
                      {detalle}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-base">
              <a
                href="https://www.credly.com/badges/e90d057c-84b6-4814-9f23-838bc8071f65"
                target="_blank"
                rel="noopener noreferrer"
                className={enlace}
              >
                Ver su certificación en Credly
              </a>
              <a
                href="https://www.linkedin.com/in/angeloleva/"
                target="_blank"
                rel="noopener noreferrer"
                className={enlace}
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Texto tal como está en la publicación (public/testimonios/testimonio-03.png). */}
        <figure className="mt-16 border-t-2 border-[#171717] pt-10 lg:mt-20">
          <blockquote className="max-w-[34ch] text-2xl font-extrabold leading-snug tracking-tight text-balance sm:text-3xl lg:text-4xl">
            “Definitivamente ha sido muy divertido e interesante usar esta
            herramienta que desde ya la estoy usando en mi trabajo”
          </blockquote>
          <figcaption className="mt-5 text-lg text-[#4a4a4a]">
            <strong className="text-[#171717]">Luis Fernando Ormachea</strong>,
            NoSQL Team Lead en Aynitech, sobre el curso de Claude Code.{" "}
            <a
              href="https://www.linkedin.com/feed/update/urn:li:share:7445646280707604480/"
              target="_blank"
              rel="noopener noreferrer"
              className={`text-[#171717] ${enlace}`}
            >
              Leer en LinkedIn
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
