"use client";
import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Braces,
  Check,
  CircleHelp,
  FileSpreadsheet,
  FileText,
  ListTodo,
  Mail,
  MessageSquareText,
  NotebookPen,
  Pause,
  Play,
  RotateCcw,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { foco, m } from "./estilos";

// Portada: el trabajo de un área antes y después. Los papeles que llegan, lo
// que el equipo le escribe a Claude y lo que queda listo para revisar. Avanza
// sola por las cinco áreas una vez; los botones llevan a cualquiera.

interface Area {
  nombre: string;
  llega: { icono: LucideIcon; texto: string }[];
  pide: string;
  titulo: string;
  Resultado: () => React.ReactNode;
}

// La respuesta empieza cuando el pedido ya se terminó de escribir.
const R = 1.9;

function Propuesta() {
  return (
    <ul className="space-y-3">
      {[
        ["Lo que pidió el cliente", 92],
        ["Precios vigentes", 64],
        ["Plazo de entrega", 48],
        ["Condiciones de pago", 76],
      ].map(([texto, ancho], i) => (
        <li
          key={texto}
          className="grid grid-cols-[1fr_1fr_auto] items-center gap-3"
        >
          <span className="text-sm font-bold leading-tight sm:text-base">
            {texto}
          </span>
          <span
            style={{ ...m(R + i * 0.18), width: `${ancho}%` }}
            className="hm-crece-x h-2.5 rounded-full bg-[#171717]/15"
          />
          <Check
            style={m(R + 0.3 + i * 0.18)}
            className="hm-aparece h-5 w-5"
            strokeWidth={3.5}
          />
        </li>
      ))}
    </ul>
  );
}

function Cruce() {
  const filas: [string, string | null][] = [
    ["Factura 1041", null],
    ["Factura 1042", "Monto distinto"],
    ["Factura 1043", null],
    ["Factura 1044", "Falta en el reporte"],
  ];
  return (
    <ul className="space-y-1.5">
      {filas.map(([factura, falla], i) => (
        <li
          key={factura}
          style={m(R + i * 0.22)}
          className={`flex items-center justify-between rounded-md px-3 py-1.5 text-sm sm:text-base ${falla ? "hm-marca bg-primary-400 font-bold" : ""}`}
        >
          <span>{factura}</span>
          {falla ? (
            <span>{falla}</span>
          ) : (
            <Check
              style={m(R + 0.1 + i * 0.22)}
              className="hm-aparece h-5 w-5"
              strokeWidth={3.5}
            />
          )}
        </li>
      ))}
    </ul>
  );
}

function Semana() {
  return (
    <ol className="grid grid-cols-5 gap-1.5 sm:gap-2">
      {["Llegada", "Accesos", "Procesos", "Equipo", "1.ª tarea"].map(
        (texto, i) => (
          <li
            key={texto}
            style={m(R + i * 0.16)}
            className={`hm-sube flex h-28 flex-col justify-between rounded-lg p-2 sm:h-32 sm:p-2.5 ${i === 4 ? "bg-primary-400" : "bg-[#f6f1e7]"}`}
          >
            <span className="text-lg font-extrabold leading-none">
              {"LMMJV"[i]}
            </span>
            <span className="text-[0.6875rem] font-bold leading-tight sm:text-sm">
              {texto}
            </span>
          </li>
        ),
      )}
    </ol>
  );
}

function Resumen() {
  const grupos = [
    { texto: "Avanzó", total: 7, clase: "bg-[#171717]" },
    { texto: "Parado", total: 2, clase: "bg-primary-400" },
    { texto: "Sin dueño", total: 3, clase: "border-2 border-[#171717]" },
  ];
  let orden = 0;
  return (
    <ul className="space-y-3.5">
      {grupos.map((g) => (
        <li
          key={g.texto}
          className="grid grid-cols-[5.5rem_1fr_auto] items-center gap-3"
        >
          <span className="text-sm font-bold sm:text-base">{g.texto}</span>
          <span className="flex gap-1 sm:gap-1.5">
            {Array.from({ length: g.total }, (_, i) => (
              <span
                key={i}
                style={m(R + orden++ * 0.06)}
                className={`hm-aparece h-5 w-5 rounded sm:h-6 sm:w-6 ${g.clase}`}
              />
            ))}
          </span>
          <span className="text-2xl font-extrabold leading-none">
            {g.total}
          </span>
        </li>
      ))}
    </ul>
  );
}

function Cambio() {
  const lineas: [number, boolean][] = [
    [58, false],
    [82, true],
    [64, true],
    [40, false],
  ];
  return (
    <div>
      <div className="space-y-2.5">
        {lineas.map(([ancho, nueva], i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="w-3 text-lg font-extrabold leading-none">
              {nueva ? "+" : ""}
            </span>
            <span
              style={{ ...m(R + i * 0.18), width: `${ancho}%` }}
              className={`hm-crece-x h-3 rounded-full ${nueva ? "bg-primary-400" : "bg-[#171717]/15"}`}
            />
          </div>
        ))}
      </div>
      <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1">
        {["Plan revisado", "Pruebas en verde"].map((t, i) => (
          <li
            key={t}
            style={m(R + 0.8 + i * 0.2)}
            className="hm-aparece flex items-center gap-2 text-sm font-bold sm:text-base"
          >
            <Check className="h-5 w-5" strokeWidth={3.5} />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

const AREAS: Area[] = [
  {
    nombre: "Ventas",
    llega: [
      { icono: Mail, texto: "Correo del cliente" },
      { icono: FileSpreadsheet, texto: "Lista de precios" },
      { icono: NotebookPen, texto: "Notas de la reunión" },
    ],
    pide: "Arma la propuesta para este cliente con los precios vigentes y nuestro tono de siempre.",
    titulo: "Propuesta comercial",
    Resultado: Propuesta,
  },
  {
    nombre: "Contabilidad",
    llega: [
      { icono: FileText, texto: "Facturas del mes" },
      { icono: FileSpreadsheet, texto: "Reporte del sistema" },
      { icono: Mail, texto: "Correos de proveedores" },
    ],
    pide: "Compara las facturas con el reporte y márcame las que no coinciden.",
    titulo: "Cruce de facturas",
    Resultado: Cruce,
  },
  {
    nombre: "RR. HH.",
    llega: [
      { icono: UserRound, texto: "Perfil del puesto" },
      { icono: BookOpen, texto: "Manual interno" },
      { icono: CircleHelp, texto: "Dudas frecuentes" },
    ],
    pide: "Prepara la primera semana de la persona que entra el lunes, día por día.",
    titulo: "Plan de bienvenida",
    Resultado: Semana,
  },
  {
    nombre: "Administración",
    llega: [
      { icono: ListTodo, texto: "Pendientes" },
      { icono: FileText, texto: "Reportes de turno" },
      { icono: Mail, texto: "Correos cruzados" },
    ],
    pide: "Resume la semana para gerencia: qué avanzó, qué está parado y qué no tiene dueño.",
    titulo: "Resumen de la semana",
    Resultado: Resumen,
  },
  {
    nombre: "Desarrollo",
    llega: [
      { icono: MessageSquareText, texto: "Pedido del cliente" },
      { icono: Braces, texto: "Código actual" },
      { icono: ListTodo, texto: "Reglas del equipo" },
    ],
    pide: "Agrega el filtro por fecha al reporte. Muéstrame el plan primero y escribe las pruebas.",
    titulo: "Cambio con sus pruebas",
    Resultado: Cambio,
  },
];
const ULTIMA = AREAS.length - 1;
const PAUSA = 7500;
const GIROS = ["-rotate-3", "rotate-2", "-rotate-1"];

export function Trabajo() {
  const [indice, setIndice] = useState(0);
  const [avanza, setAvanza] = useState(false);
  const caja = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = caja.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setAvanza(true);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!avanza) return;
    if (indice === ULTIMA) {
      setAvanza(false);
      return;
    }
    const id = setTimeout(() => setIndice(indice + 1), PAUSA);
    return () => clearTimeout(id);
  }, [avanza, indice]);

  function elegir(i: number) {
    setAvanza(false);
    setIndice(i);
  }

  function alternar() {
    if (indice === ULTIMA) {
      setIndice(0);
      setAvanza(true);
    } else setAvanza(!avanza);
  }

  const { llega, pide, titulo, Resultado } = AREAS[indice];
  const [Icono, accion] = avanza
    ? [Pause, "Pausar"]
    : indice === ULTIMA
      ? [RotateCcw, "Ver de nuevo"]
      : [Play, "Continuar"];

  return (
    <figure ref={caja} className="w-full">
      <div
        role="group"
        aria-label="Elige un área"
        className="flex flex-wrap gap-2"
      >
        {AREAS.map((a, i) => (
          <button
            key={a.nombre}
            type="button"
            aria-pressed={i === indice}
            onClick={() => elegir(i)}
            className={`min-h-11 cursor-pointer rounded-full border-2 border-[#171717] px-4 text-base font-bold transition-colors ${foco} ${i === indice ? "bg-[#171717] text-white" : "hover:bg-white"}`}
          >
            {a.nombre}
          </button>
        ))}
      </div>

      <div key={indice} className="mt-7">
        <ul
          aria-label="Lo que llega"
          className="grid grid-cols-3 gap-2 sm:gap-4"
        >
          {llega.map(({ icono: Papel, texto }, i) => (
            <li
              key={texto}
              style={m(i * 0.12)}
              className={`hm-cae ${GIROS[i]} rounded-lg border-2 border-[#171717] bg-white p-2.5 sm:p-3`}
            >
              <Papel className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2} />
              <p className="mt-1.5 min-h-[2lh] text-xs font-bold leading-tight sm:text-sm">
                {texto}
              </p>
            </li>
          ))}
        </ul>

        <svg
          aria-hidden
          viewBox="0 0 560 44"
          className="block h-auto w-full overflow-visible"
          fill="none"
          stroke="#171717"
          strokeWidth="4"
          strokeLinecap="round"
        >
          {[
            "M88 4C88 34 74 20 74 44",
            "M280 4C280 38 74 8 74 44",
            "M472 4C472 44 74 2 74 44",
          ].map((d, i) => (
            <path
              key={d}
              className="hm-trazo"
              style={m(0.45 + i * 0.08, 0.5)}
              pathLength={1}
              d={d}
            />
          ))}
        </svg>

        <p className="min-h-[7.75rem] rounded-2xl rounded-tl-none bg-[#171717] p-4 text-base font-semibold leading-snug text-white sm:min-h-[7.25rem] sm:p-5 sm:text-lg">
          <span className="mb-1 block text-sm font-bold text-primary-400">
            Tu equipo le escribe a Claude
          </span>
          {pide.split(" ").map((palabra, i) => (
            <span key={i} style={m(0.9 + i * 0.05)} className="hm-palabra">
              {palabra}{" "}
            </span>
          ))}
        </p>

        <div className="relative mt-4 rounded-2xl border-[3px] border-[#171717] bg-white p-4 sm:border-4 sm:p-6">
          <p className="mb-4 text-lg font-extrabold leading-tight sm:text-xl">
            {titulo}
          </p>
          <div className="flex h-[9.25rem] flex-col justify-center sm:h-[10.5rem]">
            <Resultado />
          </div>
          <p
            style={m(R + 1.3)}
            className="hm-aparece absolute -top-5 right-3 rounded-full border-[3px] border-[#171717] bg-primary-400 px-4 py-1.5 text-sm font-extrabold sm:-right-4 sm:text-base"
          >
            Listo para revisar
          </p>
        </div>
      </div>

      <figcaption className="mt-3 flex items-center gap-4 text-sm text-[#4a4a4a]">
        <button
          type="button"
          onClick={alternar}
          className={`flex min-h-11 cursor-pointer items-center gap-1.5 font-bold text-[#171717] ${foco}`}
        >
          <Icono className="h-4 w-4" strokeWidth={2.5} />
          {accion}
        </button>
        Ejemplos ilustrativos
      </figcaption>
    </figure>
  );
}
