"use client";
import { useEffect, useRef, useState } from "react";
import { Check, MessageCircle } from "lucide-react";

// Ejemplo ilustrativo del hero: el mismo producto (un taller mecánico que
// avisa el estado de cada auto) visto al final de cada día de la semana.
// Al cargar avanza solo de lunes a viernes una vez; después manda el usuario.

const DIAS = ["Lun", "Mar", "Mié", "Jue", "Vie"] as const;
const DIAS_LARGOS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"];
const PIE = [
  "Lunes: la idea, recortada a una sola función.",
  "Martes: las pantallas, con datos de ejemplo.",
  "Miércoles: el taller registra autos reales.",
  "Jueves: un cliente lo prueba y algo se corrige.",
  "Viernes: publicado. El cliente ya no tiene que llamar.",
];

function Lunes() {
  return (
    <div className="space-y-5">
      <p className="text-xl font-bold leading-snug sm:text-2xl">
        “Mis clientes llaman todo el día para saber si su auto está listo.”
      </p>
      <dl className="space-y-3 text-sm sm:text-base">
        <div>
          <dt className="font-bold">Qué hará</dt>
          <dd className="text-[#4a4a4a]">
            El cliente escribe su placa y ve en qué va su auto.
          </dd>
        </div>
        <div>
          <dt className="font-bold">Qué queda para después</dt>
          <dd className="text-[#4a4a4a]">Pagos, repuestos y citas.</dd>
        </div>
      </dl>
    </div>
  );
}

function Martes() {
  return (
    <div className="space-y-4">
      <p className="text-xl font-bold sm:text-2xl">¿Ya está mi auto?</p>
      <div className="rounded-lg border-2 border-dashed border-[#171717]/30 px-4 py-3 text-[#6b6b6b]">
        Escribe tu placa
      </div>
      <div className="rounded-lg border-2 border-dashed border-[#171717]/30 px-4 py-3 text-center font-bold text-[#6b6b6b]">
        Consultar
      </div>
      <div className="space-y-2 pt-2" aria-hidden>
        <div className="h-3 w-3/4 rounded-full bg-[#171717]/10" />
        <div className="h-3 w-1/2 rounded-full bg-[#171717]/10" />
      </div>
    </div>
  );
}

function Miercoles() {
  const autos = [
    { placa: "ABC-123", estado: "En reparación" },
    { placa: "XYZ-987", estado: "Listo" },
    { placa: "TAC-456", estado: "Recibido" },
  ];
  return (
    <div>
      <p className="text-xl font-bold sm:text-2xl">Autos en el taller</p>
      <ul className="mt-3 divide-y divide-[#171717]/10">
        {autos.map((a) => (
          <li
            key={a.placa}
            className="flex items-center justify-between gap-3 py-3"
          >
            <span className="font-bold tabular-nums">{a.placa}</span>
            <span
              className={`rounded-full px-3 py-1 text-sm font-semibold ${a.estado === "Listo" ? "bg-primary-400" : "bg-[#171717]/[0.07]"}`}
            >
              {a.estado}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 flex items-center gap-2 text-sm text-[#4a4a4a]">
        <Check className="h-4 w-4" /> Cambios guardados
      </p>
    </div>
  );
}

function Jueves() {
  return (
    <div className="space-y-4">
      <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-[#171717]/[0.07] px-4 py-3">
        Escribí mi placa en minúsculas y me dice que no existe.
      </p>
      <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-[#171717] px-4 py-3 text-white">
        Gracias, lo arreglo ahora.
      </p>
      <p className="flex items-start gap-2 rounded-lg bg-primary-400 px-4 py-3 font-semibold">
        <Check className="mt-0.5 h-5 w-5 shrink-0" />
        Corregido: la placa se encuentra con mayúsculas o minúsculas.
      </p>
    </div>
  );
}

function Viernes() {
  return (
    <div>
      <p className="text-sm text-[#4a4a4a]">
        Placa <span className="font-bold text-[#171717]">ABC-123</span>
      </p>
      <p className="mt-1 text-2xl font-extrabold leading-tight sm:text-3xl">
        Tu auto está listo para recoger
      </p>
      <ol className="mt-5 grid grid-cols-3 gap-2 text-sm font-semibold">
        {["Recibido", "Reparación", "Listo"].map((e) => (
          <li key={e}>
            <span className="mb-2 block h-2 rounded-full bg-primary-400" />
            {e}
          </li>
        ))}
      </ol>
      <p className="mt-6 flex items-center justify-center gap-2 rounded-lg bg-[#171717] px-4 py-3 font-bold text-white">
        <MessageCircle className="h-5 w-5" /> Escribir al taller
      </p>
    </div>
  );
}

const PANTALLAS = [Lunes, Martes, Miercoles, Jueves, Viernes];

export function SemanaDemo() {
  const [dia, setDia] = useState(0);
  const manual = useRef(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDia(4);
      return;
    }
    const id = setInterval(() => {
      if (manual.current) return clearInterval(id);
      setDia((d) => {
        if (d >= 3) clearInterval(id);
        return Math.min(d + 1, 4);
      });
    }, 2200);
    return () => clearInterval(id);
  }, []);

  function elegir(i: number) {
    manual.current = true;
    setDia(i);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    const paso = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!paso) return;
    e.preventDefault();
    const i = (dia + paso + DIAS.length) % DIAS.length;
    elegir(i);
    tabs.current[i]?.focus();
  }

  const Pantalla = PANTALLAS[dia];

  return (
    <figure className="w-full">
      <div
        role="tablist"
        aria-label="El mismo producto, día por día"
        onKeyDown={onKeyDown}
        className="grid grid-cols-5 gap-1.5"
      >
        {DIAS.map((d, i) => (
          <button
            key={d}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`dia-tab-${i}`}
            aria-label={DIAS_LARGOS[i]}
            aria-selected={dia === i}
            aria-controls="dia-panel"
            tabIndex={dia === i ? 0 : -1}
            onClick={() => elegir(i)}
            className={`cursor-pointer pb-2 text-left text-base font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] sm:text-lg ${dia === i ? "text-[#171717]" : "text-[#6b6b6b] hover:text-[#171717]"}`}
          >
            <span
              className={`mb-2 block h-2 rounded-full transition-colors duration-500 ${i <= dia ? "bg-primary-400" : "bg-[#171717]/10"}`}
            />
            {d}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id="dia-panel"
        aria-labelledby={`dia-tab-${dia}`}
        className="mt-3 flex min-h-[21rem] flex-col justify-center rounded-2xl bg-white p-6 text-[#171717] shadow-[0_30px_60px_-40px_rgba(23,23,23,0.55)] sm:min-h-[22rem] sm:p-9"
      >
        <Pantalla />
      </div>
      <figcaption className="mt-4 text-sm text-[#4a4a4a]">
        <span className="font-semibold text-[#171717]">{PIE[dia]}</span> Ejemplo
        ilustrativo: un taller mecánico.
      </figcaption>
    </figure>
  );
}
