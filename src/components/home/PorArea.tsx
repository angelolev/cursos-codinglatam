"use client";
import { useState } from "react";
import { Check } from "lucide-react";
import { recordarArea } from "./area";
import { TAREAS } from "./datos";
import { foco, m } from "./estilos";

/** Qué aprende a hacer cada área, a un toque. */
export function PorArea() {
  const [i, setI] = useState(0);
  return (
    <div className="mb-7">
      <div
        role="group"
        aria-label="Elige un área"
        className="flex flex-wrap gap-2"
      >
        {TAREAS.map((t, n) => (
          <button
            key={t.area}
            type="button"
            aria-pressed={n === i}
            onClick={() => {
              setI(n);
              recordarArea(t.area);
            }}
            className={`min-h-11 cursor-pointer rounded-full border-2 border-[#171717] px-4 text-base font-bold transition-colors ${foco} ${n === i ? "bg-[#171717] text-white" : "hover:bg-[#f6f1e7]"}`}
          >
            {t.area}
          </button>
        ))}
      </div>
      {/* Alto reservado para que la página no salte al cambiar de área. */}
      <ul
        key={i}
        aria-live="polite"
        className="mt-6 flex min-h-[16rem] flex-col gap-3 sm:min-h-[14.25rem]"
      >
        {TAREAS[i].aprenden.map((t, n) => (
          <li
            key={t}
            style={m(n * 0.12)}
            className="hm-sube flex items-center gap-4 rounded-xl bg-[#f6f1e7] p-4 text-lg font-bold leading-snug"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-400">
              <Check className="h-5 w-5" strokeWidth={3.5} />
            </span>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
