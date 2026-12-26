"use client";
import { ArrowRight } from "lucide-react";
import { avisarArea } from "./area";
import { foco } from "./estilos";

/** Lleva al cotizador con el área del programa ya marcada. */
export function IrACotizar({
  area,
  clase,
  children,
}: {
  area?: string;
  clase: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href="#contacto"
      onClick={() => avisarArea(area)}
      className={`group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg px-7 py-4 text-lg font-bold transition active:scale-[0.98] sm:w-auto ${foco} ${clase}`}
    >
      {children}
      <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
    </a>
  );
}
