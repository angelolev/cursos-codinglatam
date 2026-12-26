import Image from "next/image";
import { ArrowRight, BadgeCheck } from "lucide-react";
import anthropicWordmark from "@/assets/anthropic-wordmark.png";
import claudeSpark from "@/assets/claude-spark.png";
import { boton, botonLinea } from "./estilos";
import { CON_MARCAS } from "./marcas";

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
      {/* "Con certificación" y no "estamos certificados": Anthropic certifica
          a la persona, no a la empresa. El logo blanco va sobre tinta para no
          cambiarle el color. */}
      <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-3">
        {CON_MARCAS && (
          <span className="flex h-12 items-center gap-3 rounded-lg bg-[#171717] px-4">
            <Image src={claudeSpark} alt="Claude" className="h-7 w-7" />
            <Image
              src={anthropicWordmark}
              alt="Anthropic"
              className="h-3.5 w-auto"
            />
          </span>
        )}
        <p className="flex items-center gap-2 text-lg font-bold">
          <BadgeCheck className="h-7 w-7 shrink-0 fill-primary-400" />
          Con certificación oficial de Anthropic
        </p>
      </div>
    </div>
  );
}
