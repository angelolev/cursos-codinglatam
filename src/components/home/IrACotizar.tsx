"use client";
import { ArrowRight } from "lucide-react";
import { cotizar, type Inicio } from "./area";
import { foco } from "./estilos";

/** Lleva al cotizador con el área y el formato ya marcados. */
export function IrACotizar({
  area,
  formato,
  clase,
  children,
}: Inicio & {
  clase: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href="#contacto"
      onClick={() => cotizar({ area, formato })}
      className={`group inline-flex items-center gap-2 text-lg font-bold ${foco} ${clase}`}
    >
      {children}
      <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
    </a>
  );
}
