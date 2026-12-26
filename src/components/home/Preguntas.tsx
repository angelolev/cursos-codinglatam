import { Plus } from "lucide-react";
import { PREGUNTAS } from "./datos";
import { contenedor, foco, h2 } from "./estilos";

export function Preguntas() {
  return (
    <section className="border-t border-[#171717]/15">
      <div
        className={`${contenedor} grid grid-cols-1 gap-10 py-20 lg:grid-cols-[1fr_1.8fr] lg:py-28`}
      >
        <h2 className={h2}>Lo que suelen preguntar las empresas</h2>
        <div className="border-t-2 border-[#171717]">
          {PREGUNTAS.map((p) => (
            <details
              key={p.pregunta}
              className="hm-abre group border-b border-[#171717]/20 py-5 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary
                className={`flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold sm:text-xl ${foco}`}
              >
                {p.pregunta}
                <Plus className="h-6 w-6 shrink-0 transition-transform duration-200 group-open:rotate-45" />
              </summary>
              <p className="mt-3 max-w-[60ch] text-lg leading-relaxed text-[#4a4a4a]">
                {p.respuesta}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
