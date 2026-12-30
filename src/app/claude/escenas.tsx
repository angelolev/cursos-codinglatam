import type { ReactNode } from "react";
import Image from "next/image";
import {
  Bell,
  CalendarDays,
  Check,
  CheckCheck,
  Copy,
  Download,
  FileText,
  FolderOpen,
  LayoutDashboard,
  Lock,
  Mail,
  MessageSquareText,
  Presentation,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import tortaChocolate from "@/assets/lanzalo/torta-chocolate.webp";
import tortaFresa from "@/assets/lanzalo/torta-fresa.webp";
import tortaVainilla from "@/assets/lanzalo/torta-vainilla.webp";
import claudeSpark from "@/assets/claude-spark.png";
import { WhatsAppIcon } from "@/components/claude-brochure/primitives";
import { m } from "@/components/home/estilos";

// Una escena por clase: lo que el alumno pide y lo que obtiene ese día, como
// se vería en su pantalla. Lo que se hace en cada una sale de SESIONES
// (datos.ts). Personas, negocios y cifras son inventados.
//
// `r` es el segundo en que Claude empieza a entregar el resultado.

type Panel = (p: { r: number }) => ReactNode;

export interface Escena {
  /** Quién lo pide. Entre las ocho hay carreras, trabajos y negocios. */
  quien: string;
  herramienta: string;
  adjunto?: { Icono: LucideIcon; texto: string };
  pide: string;
  pasos: [string, string];
  responde: string;
  archivo: { Icono: LucideIcon; texto: string };
  Panel: Panel;
}

const GRIS = "text-[#6b7280]";

/** Barra superior del resultado, con su acción. */
function Accion({
  Icono,
  children,
}: {
  Icono: LucideIcon;
  children: ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#dcdee3] bg-white px-2.5 py-1.5 text-xs font-bold">
      <Icono className="h-3.5 w-3.5" />
      {children}
    </span>
  );
}

// ------------------------------------------------- 1. Tu primer día con Claude

function Repaso({ r }: { r: number }) {
  const pasos = [
    ["Suma tus costos fijos del mes", "S/ 2,000"],
    ["Calcula lo que te deja cada café", "S/ 10 − S/ 6 = S/ 4"],
    ["Divide los dos números", "2,000 ÷ 4 = 500"],
  ];
  return (
    <div className="flex h-full flex-col">
      <p style={m(r)} className="hm-sube text-base font-extrabold leading-tight">
        Punto de equilibrio de una cafetería
      </p>
      <ol className="mt-2.5 space-y-2">
        {pasos.map(([texto, cuenta], i) => (
          <li
            key={texto}
            style={m(r + 0.25 + i * 0.3)}
            className="hm-sube flex items-start gap-2.5 text-[0.8125rem] leading-snug"
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#171717] text-[0.6875rem] font-bold text-white">
              {i + 1}
            </span>
            <span>
              {texto}
              <b className="block tabular-nums">{cuenta}</b>
            </span>
          </li>
        ))}
      </ol>
      <div className="mt-3 min-h-0 flex-1">
        <svg
          viewBox="0 0 320 104"
          preserveAspectRatio="xMidYMid meet"
          className="h-full w-full"
        >
          <path d="M8 6v84h304" fill="none" stroke="#c9ccd3" strokeWidth="1.5" />
          <path
            className="hm-trazo"
            style={m(r + 1.2, 0.7)}
            pathLength={1}
            d="M8 66L304 30"
            fill="none"
            stroke="#9aa0ab"
            strokeWidth="3"
          />
          <path
            className="hm-trazo"
            style={m(r + 1.4, 0.7)}
            pathLength={1}
            d="M8 90L304 6"
            fill="none"
            stroke="#c15f3c"
            strokeWidth="3"
          />
          <g className="hm-aparece" style={m(r + 2.1)}>
            <circle
              cx="156"
              cy="48"
              r="6"
              fill="#ecb033"
              stroke="#171717"
              strokeWidth="2.5"
            />
            <path d="M156 56v34" stroke="#171717" strokeDasharray="3 3" />
          </g>
          <g fontSize="12" fontWeight="700" fill="#171717">
            <text x="156" y="103" textAnchor="middle">
              500 cafés
            </text>
            <text x="232" y="18" textAnchor="end" fill="#c15f3c">
              Lo que vendes
            </text>
            <text x="306" y="57" textAnchor="end" fill="#6b7280">
              Lo que gastas
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}

// --------------------------------------------------- 2. Escribe en 10 minutos

function Correo({ r }: { r: number }) {
  return (
    <div className="flex h-full flex-col text-[0.8125rem] leading-snug">
      <dl style={m(r)} className="hm-sube">
        {[
          ["Para", "Carla Medina"],
          ["Asunto", "Tu contrato estará listo el viernes"],
        ].map(([k, v]) => (
          <div key={k} className="flex gap-3 border-b border-[#e7e8ec] py-2">
            <dt className={`w-12 shrink-0 ${GRIS}`}>{k}</dt>
            <dd className="font-bold">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 space-y-2.5">
        {[
          "Hola, Carla:",
          "Tu contrato pasa del miércoles al viernes. Me falta revisar bien las penalidades y prefiero que firmes con tranquilidad.",
          "¿Te llamo el jueves y lo vemos juntas?",
          "Un abrazo, Lucía",
        ].map((t, i) => (
          <p key={t} style={m(r + 0.35 + i * 0.35)} className="hm-sube">
            {t}
          </p>
        ))}
      </div>
      <p
        style={m(r + 1.9)}
        className="hm-aparece mt-auto flex flex-wrap gap-2 pt-3"
      >
        <Accion Icono={Copy}>Copiar</Accion>
        <span className="rounded-md bg-[#f3f1ea] px-2.5 py-1.5 text-xs font-bold">
          Más corto
        </span>
        <span className="rounded-md bg-[#f3f1ea] px-2.5 py-1.5 text-xs font-bold">
          Más formal
        </span>
      </p>
    </div>
  );
}

// --------------------------------------------------- 3. Tus Excel, resueltos

const VENTAS: [string, number][] = [
  ["Lun", 1900],
  ["Mar", 2300],
  ["Mié", 2100],
  ["Jue", 2900],
  ["Vie", 3700],
  ["Sáb", 5500],
];

function Dashboard({ r }: { r: number }) {
  return (
    <div className="flex h-full flex-col gap-2.5">
      <ul className="grid grid-cols-3 gap-2">
        {[
          ["Ventas", "S/ 18,400"],
          ["Pedidos", "460"],
          ["Por pedido", "S/ 40"],
        ].map(([k, v], i) => (
          <li
            key={k}
            style={m(r + i * 0.12)}
            className={`hm-sube rounded-lg px-2.5 py-2 leading-tight ${i === 0 ? "bg-[#15794d] text-white" : "border border-[#e7e8ec]"}`}
          >
            <span
              className={`block text-[0.6875rem] font-semibold ${i === 0 ? "text-white/85" : GRIS}`}
            >
              {k}
            </span>
            <span className="whitespace-nowrap text-sm font-extrabold tabular-nums sm:text-base">
              {v}
            </span>
          </li>
        ))}
      </ul>
      <div className="flex min-h-0 flex-1 flex-col rounded-lg border border-[#e7e8ec] p-2.5">
        <p className="text-xs font-bold">Ventas por día</p>
        <ul className="mt-2 flex min-h-0 flex-1 items-stretch gap-2">
          {VENTAS.map(([dia, v], i) => (
            <li key={dia} className="flex flex-1 flex-col text-center">
              <span className="flex min-h-0 flex-1 flex-col justify-end">
                <span
                  style={m(r + 1 + i * 0.09)}
                  className="hm-palabra text-[0.625rem] font-bold tabular-nums leading-relaxed"
                >
                  {(v / 1000).toFixed(1)}k
                </span>
                <span
                  style={{ ...m(r + 0.4 + i * 0.09), height: `${v / 70}%` }}
                  className={`hm-crece-y block rounded-t ${dia === "Sáb" ? "bg-[#15794d]" : "bg-[#a9dac0]"}`}
                />
              </span>
              <span className={`mt-1 text-[0.6875rem] font-semibold ${GRIS}`}>
                {dia}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <p
        style={m(r + 1.6)}
        className="hm-sube rounded-lg bg-[#fdf3d9] px-3 py-2 text-[0.8125rem] font-bold leading-snug"
      >
        El sábado haces el 30% de tus ventas. Ese día te conviene tener más
        stock.
      </p>
    </div>
  );
}

// ------------------------------------- 4. Un asistente que conoce tu negocio

function Chat({ r }: { r: number }) {
  return (
    <div className="flex h-full flex-col">
      <p className={`text-xs font-bold ${GRIS}`}>Tu asistente ya leyó</p>
      <ul className="mt-1.5 flex flex-wrap gap-1.5">
        {["Precios 2027", "Envíos y cambios", "Preguntas"].map((t, i) => (
          <li
            key={t}
            style={m(r + i * 0.12)}
            className="hm-aparece flex items-center gap-1 rounded-md border border-[#dcdee3] px-2 py-1 text-[0.6875rem] font-bold"
          >
            <FileText className="h-3 w-3 text-[#c15f3c]" />
            {t}
          </li>
        ))}
      </ul>
      <div
        style={m(r + 0.4)}
        className="hm-sube mt-3 flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-[#dcdee3]"
      >
        <p className="flex items-center gap-2 bg-[#0b6b5d] px-3 py-2 text-[0.8125rem] font-bold text-white">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f3d9c4] text-[0.6875rem] text-[#7a3d1d]">
            R
          </span>
          Rosa
          <WhatsAppIcon className="ml-auto h-4 w-4" />
        </p>
        <div className="flex flex-1 flex-col justify-center gap-2 bg-[#efeae2] p-2.5 text-[0.8125rem] leading-snug">
          <p className="w-fit max-w-[88%] rounded-lg rounded-tl-none bg-white px-2.5 py-1.5">
            Hola, ¿cuánto está la monstera? ¿Me llega hoy?
          </p>
          <p
            style={m(r + 1.1)}
            className="hm-sube ml-auto w-fit max-w-[92%] rounded-lg rounded-tr-none bg-[#d9fdd3] px-2.5 py-1.5"
          >
            ¡Hola, Rosa! Está S/ 60, con maceta. Si la pides antes de las 2, te
            llega hoy mismo. ¿Te la separo?
            <span
              className={`mt-0.5 flex items-center justify-end gap-1 text-[0.625rem] ${GRIS}`}
            >
              11:42 <CheckCheck className="h-3.5 w-3.5 text-[#2f8fd6]" />
            </span>
          </p>
          <p
            style={m(r + 2.4)}
            className="hm-sube hidden w-fit rounded-lg rounded-tl-none bg-white px-2.5 py-1.5 @min-[35rem]:block"
          >
            ¡Sí, por favor! Te paso mi dirección.
          </p>
        </div>
      </div>
    </div>
  );
}

// -------------------------------------------------- 5. Diseña sin ser diseñador

const VERDE = "#1f4d3f";
const DURAZNO = "#f6dcc6";

function Laminas({ r }: { r: number }) {
  const barras = [38, 62, 100];
  return (
    <div className="grid h-full grid-cols-[3.75rem_1fr] gap-2.5">
      <ul className="flex flex-col gap-1.5">
        {[0, 1, 2, 3, 4].map((i) => (
          <li
            key={i}
            style={{
              ...m(r + i * 0.15),
              backgroundColor: [DURAZNO, VERDE, "#fff", "#e2724b", DURAZNO][i],
            }}
            className={`hm-sube relative aspect-video w-full rounded border ${i === 1 ? "border-[#171717] outline-2 outline-[#171717]" : "border-[#dcdee3]"}`}
          >
            <span
              className="absolute left-1.5 top-1.5 h-1 w-7 rounded-full"
              style={{ backgroundColor: [VERDE, DURAZNO, VERDE, "#fff", VERDE][i] }}
            />
            <span
              className="absolute left-1.5 top-3.5 h-[3px] w-5 rounded-full opacity-60"
              style={{ backgroundColor: [VERDE, DURAZNO, VERDE, "#fff", VERDE][i] }}
            />
            {(i === 2 || i === 0) && (
              <span
                className="absolute bottom-1.5 right-1.5 h-3 w-4 rounded-sm"
                style={{ backgroundColor: "#e2724b" }}
              />
            )}
          </li>
        ))}
      </ul>
      <div className="flex min-w-0 flex-col">
        <div
          style={{ ...m(r + 0.5), backgroundColor: VERDE }}
          className="av-entra flex min-h-0 flex-1 flex-col rounded-lg p-3.5 text-white"
        >
          <p className="text-[0.6875rem] font-bold" style={{ color: DURAZNO }}>
            Encuesta a 120 estudiantes
          </p>
          <p className="mt-1 text-lg font-extrabold leading-[1.15] sm:text-xl">
            La gente vuelve por la atención, no por el precio
          </p>
          <ul className="mt-auto space-y-2 pt-3 text-xs font-semibold @min-[35rem]:space-y-3.5">
            {["Precio", "Ubicación", "Atención"].map((t, i) => (
              <li key={t} className="grid grid-cols-[4rem_1fr] items-center gap-2">
                {t}
                <span
                  style={{
                    ...m(r + 1.1 + i * 0.18),
                    width: `${barras[i]}%`,
                    backgroundColor: i === 2 ? "#e2724b" : DURAZNO,
                  }}
                  className="hm-crece-x block h-3.5 rounded-sm @min-[35rem]:h-6"
                />
              </li>
            ))}
          </ul>
        </div>
        <p
          style={m(r + 1.8)}
          className="hm-aparece mt-2.5 flex items-center justify-between gap-2"
        >
          <span className="flex gap-1">
            {[VERDE, DURAZNO, "#e2724b"].map((c) => (
              <span
                key={c}
                className="h-5 w-5 rounded-full border border-black/10"
                style={{ backgroundColor: c }}
              />
            ))}
          </span>
          <Accion Icono={Download}>Descargar</Accion>
        </p>
      </div>
    </div>
  );
}

// --------------------------------------- 6. Conectado y trabajando por ti

function Programada({ r }: { r: number }) {
  return (
    <div className="flex h-full flex-col">
      <ul className="grid grid-cols-3 gap-2">
        {(
          [
            [Mail, "Gmail"],
            [CalendarDays, "Calendar"],
            [FolderOpen, "Drive"],
          ] as [LucideIcon, string][]
        ).map(([Icono, t], i) => (
          <li
            key={t}
            style={m(r + i * 0.15)}
            className="hm-sube rounded-lg border border-[#e7e8ec] px-2.5 py-2 text-xs font-bold"
          >
            <Icono className="mb-1 h-4 w-4 text-[#c15f3c]" />
            {t}
            <span className="flex items-center gap-1 text-[0.6875rem] font-semibold text-[#15794d]">
              <Check className="h-3 w-3" strokeWidth={3.5} />
              Conectado
            </span>
          </li>
        ))}
      </ul>
      <div
        style={m(r + 0.6)}
        className="hm-sube mt-2.5 flex min-h-0 flex-1 flex-col rounded-lg border border-[#e7e8ec]"
      >
        <p className="flex items-center gap-3 border-b border-[#e7e8ec] px-3 py-2.5 leading-tight">
          <span className="min-w-0 flex-1">
            <b className="block text-sm font-extrabold">Reporte de la semana</b>
            <span className={`text-xs font-semibold ${GRIS}`}>
              Todos los viernes, 4:00 p. m.
            </span>
          </span>
          <span className="flex h-6 w-10 shrink-0 items-center justify-end rounded-full bg-[#15794d] p-0.5">
            <span className="h-5 w-5 rounded-full bg-white" />
          </span>
        </p>
        <ul className="flex flex-1 flex-col justify-evenly px-3 py-2 text-[0.8125rem] leading-snug">
          {[
            ["Leyó 6 archivos", "Carpeta Avances"],
            ["Armó el reporte", "Semana 4.docx"],
            ["Dejó el correo listo", "En tus borradores"],
          ].map(([t, d], i) => (
            <li
              key={t}
              style={m(r + 1.1 + i * 0.45)}
              className="hm-sube flex items-center gap-2.5"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-400">
                <Check className="h-3 w-3" strokeWidth={4} />
              </span>
              <b className="flex-1">{t}</b>
              <span className={`text-right text-xs font-semibold ${GRIS}`}>
                {d}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ------------------------------------------------------- 7. Tu catálogo web

function Catalogo({ r }: { r: number }) {
  const tortas = [
    { foto: tortaFresa, nombre: "Fresa", precio: "S/ 65" },
    { foto: tortaChocolate, nombre: "Chocolate", precio: "S/ 70" },
    { foto: tortaVainilla, nombre: "Vainilla", precio: "S/ 60" },
  ];
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-lg border border-[#dcdee3]">
      <p className="flex items-center gap-1.5 border-b border-[#e7e8ec] bg-[#f4f5f7] px-3 py-1.5 text-[0.6875rem] font-semibold text-[#4b5563]">
        <Lock className="h-3 w-3" />
        dulce-antojo.netlify.app
      </p>
      <div className="flex min-h-0 flex-1 flex-col bg-[#fff8f4] p-3">
        <p
          style={m(r)}
          className="hm-sube flex min-h-10 items-center justify-between gap-2 text-[#7c2541]"
        >
          <b className="text-lg font-extrabold leading-tight">Dulce Antojo</b>
          <span
            style={m(r + 2.2)}
            className="av-entra flex items-center gap-2 rounded-lg bg-[#171717] px-2.5 py-1.5 text-xs font-bold leading-tight text-white shadow-lg"
          >
            <Bell className="h-4 w-4 shrink-0 text-primary-400" />
            <span>
              Nuevo pedido
              <span className="block font-semibold text-white/75">
                Torta de fresa
              </span>
            </span>
          </span>
        </p>
        <ul className="mt-2.5 grid min-h-0 flex-1 grid-cols-3 gap-2">
          {tortas.map((t, i) => (
            <li
              key={t.nombre}
              style={m(r + 0.3 + i * 0.18)}
              className="hm-sube flex min-h-0 flex-col overflow-hidden rounded-lg bg-white shadow-sm"
            >
              <span className="relative block min-h-0 flex-1 bg-[#fbe6dc]">
                <Image
                  src={t.foto}
                  alt=""
                  fill
                  sizes="140px"
                  className="object-cover"
                />
              </span>
              <span className="px-2 py-1.5 text-xs leading-tight">
                <b className="block">{t.nombre}</b>
                {t.precio}
              </span>
            </li>
          ))}
        </ul>
        <p
          style={m(r + 1.3)}
          className="hm-aparece mt-2.5 flex items-center justify-center gap-2 rounded-lg bg-[#1da851] py-2 text-[0.8125rem] font-bold text-white"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Pedir por WhatsApp
        </p>
      </div>
    </div>
  );
}

// --------------------------------------- 8. Un agente que te escribe primero

function Duet({ r }: { r: number }) {
  return (
    <div className="flex h-full flex-col text-[0.8125rem] leading-snug">
      <p className={`text-center text-[0.6875rem] font-semibold ${GRIS}`}>
        Hoy, 7:30 a. m.
      </p>
      <div
        style={m(r)}
        className="hm-sube mt-1.5 rounded-2xl rounded-tl-none bg-[#f3f1ea] px-3 py-2.5"
      >
        <p className="font-bold">¡Buenos días, Valeria! Hoy tienes 3 cosas:</p>
        <ul className="mt-2 space-y-2">
          {[
            ["10:00", "Reunión con Diego. Ya te dejé el resumen."],
            ["6:00", "Entrega del informe de Estadística."],
            ["Correo", "Tu profesor movió la asesoría al jueves."],
          ].map(([k, t], i) => (
            <li
              key={k}
              style={m(r + 0.4 + i * 0.3)}
              className="hm-sube grid grid-cols-[3.25rem_1fr] gap-2"
            >
              <b className="h-fit rounded bg-white py-0.5 text-center text-[0.6875rem] tabular-nums">
                {k}
              </b>
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div
        style={m(r + 1.6)}
        className="hm-sube mt-2 rounded-2xl rounded-tl-none bg-[#f3f1ea] px-3 py-2.5"
      >
        <p>
          Le preparé esta respuesta:{" "}
          <b>“Gracias, profesor. El jueves me queda bien.”</b> ¿La envío?
        </p>
        <p className="mt-2 flex gap-2">
          <span className="rounded-lg bg-[#171717] px-3 py-1.5 text-xs font-bold text-white">
            Sí, envíala
          </span>
          <span className="rounded-lg border border-[#171717]/25 bg-white px-3 py-1.5 text-xs font-bold">
            Cambiarla
          </span>
        </p>
      </div>
      {/* Solo donde hay alto de sobra. */}
      <div className="mt-2 hidden flex-col gap-2 @min-[35rem]:flex">
        <p
          style={m(r + 2.6)}
          className="hm-sube ml-auto w-fit rounded-2xl rounded-br-md bg-primary-400 px-3 py-2 font-semibold"
        >
          Sí, envíala
        </p>
        <p
          style={m(r + 3.1)}
          className="hm-sube flex items-center gap-1.5 font-semibold text-[#15794d]"
        >
          <Check className="h-4 w-4" strokeWidth={3} />
          Enviada. ¡Que te vaya bien hoy!
        </p>
      </div>
    </div>
  );
}

/** Claude, tal como firma en cada escena. */
export function Chispa({ className = "" }: { className?: string }) {
  return <Image src={claudeSpark} alt="" sizes="20px" className={className} />;
}

// En el orden de SESIONES.
export const ESCENAS: Escena[] = [
  {
    quien: "Estudiante de Administración",
    herramienta: "Claude",
    pide: "Tengo examen el viernes. Explícame el punto de equilibrio con una cafetería, en 3 pasos.",
    pasos: ["Entendiendo tu examen", "Armando un ejemplo fácil"],
    responde: "Listo. ¿Te hago 5 preguntas para practicar?",
    archivo: { Icono: FileText, texto: "Tu repaso" },
    Panel: Repaso,
  },
  {
    quien: "Abogada independiente",
    herramienta: "Claude",
    pide: "Avísale a mi clienta que su contrato pasa al viernes: falta revisar las penalidades. Usa mi tono.",
    pasos: ["Usando tu estilo", "Escribiendo el correo"],
    responde: "Lo dejé cercano y directo, como escribes tú.",
    archivo: { Icono: Mail, texto: "Borrador de correo" },
    Panel: Correo,
  },
  {
    quien: "Encargado de una tienda",
    herramienta: "Claude",
    adjunto: { Icono: FileText, texto: "ventas-diciembre.xlsx" },
    pide: "Analiza mis ventas y muéstrame lo más importante en un dashboard.",
    pasos: ["Leyendo 460 pedidos", "Creando el dashboard"],
    responde: "Listo. Tu mejor día es el sábado.",
    archivo: { Icono: LayoutDashboard, texto: "Dashboard de ventas" },
    Panel: Dashboard,
  },
  {
    quien: "Dueña de una tienda de plantas",
    herramienta: "Claude, Proyectos",
    pide: "Rosa pregunta cuánto está la monstera y si le llega hoy. Respóndele con mi tono.",
    pasos: ["Buscando en tus precios", "Revisando tus envíos"],
    responde: "Aquí está, lista para copiar en WhatsApp.",
    archivo: { Icono: MessageSquareText, texto: "Respuesta para Rosa" },
    Panel: Chat,
  },
  {
    quien: "Estudiante de Marketing",
    herramienta: "Claude Design",
    adjunto: { Icono: FileText, texto: "trabajo-final.docx" },
    pide: "Convierte mi trabajo final en 5 láminas, con los colores de mi grupo.",
    pasos: ["Resumiendo tu trabajo", "Diseñando 5 láminas"],
    responde: "Listas para exponer. ¿Cambiamos algo?",
    archivo: { Icono: Presentation, texto: "Exposición final" },
    Panel: Laminas,
  },
  {
    quien: "Coordinadora de un colegio",
    herramienta: "Cowork",
    pide: "Cada viernes junta los avances de mi carpeta, arma el reporte y déjame el correo listo.",
    pasos: ["Conectando tus apps", "Programando la tarea"],
    responde: "Hecho. El viernes lo encuentras listo para revisar.",
    archivo: { Icono: CalendarDays, texto: "Tarea programada" },
    Panel: Programada,
  },
  {
    quien: "Repostera con pedidos en casa",
    herramienta: "Claude Code",
    pide: "Crea la web de mis tortas, con precios y un botón para pedir por WhatsApp.",
    pasos: ["Creando tu catálogo", "Publicando tu web"],
    responde: "Tu web ya está en internet. Compártela.",
    archivo: { Icono: ShoppingBag, texto: "Tu catálogo web" },
    Panel: Catalogo,
  },
  {
    quien: "Ingeniera que estudia y trabaja",
    herramienta: "Claude Duet",
    pide: "Cada mañana revisa mi correo y mi calendario, y dime qué es lo importante.",
    pasos: ["Revisando tu correo", "Revisando tu calendario"],
    responde: "Desde mañana te escribo a las 7:30.",
    archivo: { Icono: Bell, texto: "Tu resumen de la mañana" },
    Panel: Duet,
  },
];
