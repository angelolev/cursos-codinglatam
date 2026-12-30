import type { ReactNode } from "react";
import { FileSpreadsheet, GraduationCap, MessageCircle } from "lucide-react";
import { WhatsAppIcon } from "@/components/claude-brochure/primitives";
import { m } from "@/components/home/estilos";

// El montón de pendientes que acompaña a "¿Te suena conocido?": una ventana por
// cada frase de DOLORES (datos.ts), en el mismo orden. Al pasar el cursor por
// una frase, su ventana sale al frente (avance.css). Los datos son inventados.

function Ventana({
  lugar,
  retraso,
  children,
}: {
  lugar: string;
  retraso: number;
  children: ReactNode;
}) {
  return (
    <div className={`av-hoja absolute ${lugar}`}>
      <div
        className="hm-cae overflow-hidden rounded-xl border border-[#171717]/15 bg-white text-xs shadow-[0_18px_40px_-16px_rgba(23,23,23,0.45)] sm:text-sm"
        style={m(retraso)}
      >
        {children}
      </div>
    </div>
  );
}

/** Lo que te piden en clase. */
function Aula() {
  return (
    <>
      <p className="flex items-center gap-2 bg-[#2b4a8b] px-3 py-2 font-bold text-white sm:px-4">
        <GraduationCap className="h-4 w-4" />
        Aula virtual
      </p>
      <div className="px-3 py-3 sm:px-4">
        <p className="font-bold">Informe final</p>
        <p className="text-[#6b7280]">Vence hoy, 11:59 p. m.</p>
        <p className="mt-2 inline-block rounded bg-[#fde8e6] px-2 py-0.5 font-bold text-[#a62b1f]">
          Sin entregar
        </p>
      </div>
    </>
  );
}

const FILAS = [
  ["Semana 1", "4,210", "#N/D"],
  ["Semana 2", "3,985", "#N/D"],
  ["Semana 3", "4,460", "#N/D"],
];

/** El reporte de todas las semanas. */
function Hoja() {
  return (
    <>
      <p className="flex items-center gap-2 bg-[#17784d] px-3 py-2 font-bold text-white sm:px-4">
        <FileSpreadsheet className="h-4 w-4 shrink-0" />
        <span className="truncate">reporte_FINAL_v7.xlsx</span>
      </p>
      <div className="grid grid-cols-[1.4fr_1fr_1fr] tabular-nums">
        {FILAS.flat().map((celda, i) => (
          <span
            key={i}
            className={`border-b border-r border-[#e3e5e8] px-2 py-1.5 sm:px-3 ${
              i % 3 ? "text-right" : ""
            } ${i % 3 === 2 ? "bg-[#fde8e6] font-bold text-[#a62b1f]" : ""}`}
          >
            {celda}
          </span>
        ))}
      </div>
    </>
  );
}

const CHATS = [
  ["Karla", "¿Precio?", 2],
  ["Don Luis", "¿Ya salió mi pedido?", 4],
  ["Milena", "¿Hola? ¿Siguen ahí?", 7],
] as const;

/** Los clientes que esperan respuesta. */
function Mensajes() {
  return (
    <>
      <p className="flex items-center gap-2 bg-[#0b6b5b] px-3 py-2 font-bold text-white sm:px-4">
        <WhatsAppIcon className="h-4 w-4" />
        Sin responder
      </p>
      {CHATS.map(([nombre, texto, n], i) => (
        <div
          key={nombre}
          className="flex items-center gap-3 border-b border-[#e9ebee] px-3 py-2 last:border-0 sm:px-4"
        >
          <span
            className="hm-aparece grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#1faa53] text-[0.6875rem] font-bold text-white"
            style={m(1.5 + i * 0.25)}
          >
            {n}
          </span>
          <div className="min-w-0 flex-1 leading-snug">
            <p className="font-bold">{nombre}</p>
            <p className="truncate text-[#6b7280]">{texto}</p>
          </div>
        </div>
      ))}
    </>
  );
}

const PREGUNTAS = [
  "sinónimo de importante",
  "qué es un FODA",
  "resume esto",
];

/** La IA usada como buscador: preguntas sueltas, sin más. */
function Sueltas() {
  return (
    <>
      <p className="flex items-center gap-2 border-b border-[#e3e5e8] bg-[#f2f2f0] px-3 py-2 font-bold sm:px-4">
        <MessageCircle className="h-4 w-4" />
        Chat nuevo
      </p>
      <div className="flex flex-col items-end gap-1.5 p-3 sm:p-4">
        {PREGUNTAS.map((p, i) => (
          <p
            key={p}
            className="hm-sube rounded-2xl rounded-br-sm bg-[#e9e5da] px-3 py-1.5 font-medium"
            style={m(1.9 + i * 0.3)}
          >
            {p}
          </p>
        ))}
      </div>
    </>
  );
}

export function Pendientes() {
  return (
    <div
      aria-hidden="true"
      className="av-monton relative mx-auto h-[21.5rem] w-full max-w-[34rem] select-none sm:h-[26rem] lg:mx-0 lg:h-[28rem]"
    >
      <Ventana lugar="left-0 top-2 w-[56%] -rotate-3" retraso={0.1}>
        <Aula />
      </Ventana>
      <Ventana lugar="right-0 top-[13%] w-[60%] rotate-2" retraso={0.4}>
        <Hoja />
      </Ventana>
      <Ventana lugar="left-[2%] top-[43%] w-[56%] rotate-1" retraso={0.7}>
        <Mensajes />
      </Ventana>
      <Ventana lugar="right-[1%] top-[56%] w-[52%] -rotate-2" retraso={1}>
        <Sueltas />
      </Ventana>
    </div>
  );
}
