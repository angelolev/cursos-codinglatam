import Image from "next/image";
import { ArrowRight } from "lucide-react";
import angeloImage from "@/assets/angelo-devfest.jpg";
import { boton, botonLinea } from "./estilos";

// Solo dos botones, uno por público: empresas y profesionales. La llamada ya
// está en el menú y la animación de al lado avanza sola.
export function Portada() {
  return (
    <div className="min-w-0">
      <h1 className="text-[2.75rem] font-extrabold leading-[1.1] tracking-tight text-balance sm:text-6xl sm:leading-[1.1] xl:text-7xl xl:leading-[1.1]">
        Que tu equipo use la IA{" "}
        <span className="inline-block whitespace-nowrap rounded-md bg-primary-400 px-2 pb-[0.06em] leading-none">
          de verdad
        </span>
      </h1>
      <p className="mt-6 max-w-[40ch] text-pretty text-xl leading-relaxed text-[#4a4a4a]">
        Capacitación en Claude, en vivo y con práctica, para empresas y
        profesionales independientes.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a href="#programas" className={boton}>
          Capacitar a mi equipo
          <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
        </a>
        <a href="#cursos" className={botonLinea}>
          Aprender por mi cuenta
        </a>
      </div>
      {/* La certificación es de Angelo, no de la empresa: va con su nombre. */}
      <div className="mt-9 flex items-center gap-3">
        <span className="h-14 w-14 shrink-0 overflow-hidden rounded-full">
          <Image
            src={angeloImage}
            alt=""
            sizes="256px"
            className="h-full w-full origin-[54%_9%] scale-[2.2] object-cover object-[50%_12%]"
          />
        </span>
        <p className="text-lg leading-snug">
          <strong className="block font-extrabold">Angelo Leva</strong>
          Certificado oficialmente por Anthropic
        </p>
      </div>
    </div>
  );
}
