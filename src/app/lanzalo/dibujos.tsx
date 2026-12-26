import type { CSSProperties } from "react";
import {
  Bell,
  Bike,
  CalendarDays,
  ChartColumn,
  CreditCard,
  Heart,
  MapPin,
  MessageCircle,
  Package,
  PawPrint,
  Receipt,
  Search,
  Star,
  Truck,
  Users,
  Video,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { AlVer } from "./AlVer";

// Dibujos animados de la landing. Son SVG propios, sin librerías; el
// movimiento está en ./lanzalo.css y siempre termina en lo que se ve aquí.

const TINTA = "#171717";
const ORO = "#ecb033";

/** Variables CSS de una animación: retraso y duración, en segundos. */
const m = (retraso: number, duracion?: number) =>
  ({
    "--d": `${retraso}s`,
    ...(duracion && { "--t": `${duracion}s` }),
  }) as CSSProperties;

/** Lunes a viernes como una fila de calendario; sin fechas, muestra las letras. */
export function Calendario({ dias }: { dias: number[] | null }) {
  return (
    <div aria-hidden className="flex h-14 items-end gap-1 sm:gap-1.5">
      {["L", "M", "M", "J", "V"].map((letra, i) => (
        <span
          key={i}
          style={m(0.1 + i * 0.12)}
          className="lz-aparece flex h-14 w-[1.8rem] flex-col items-center justify-center rounded-lg bg-primary-400 font-extrabold leading-none sm:w-10"
        >
          <span className="mb-1.5 text-xs font-bold">{letra}</span>
          {dias && <span className="text-xl">{dias[i]}</span>}
        </span>
      ))}
    </div>
  );
}

/** Reloj con la franja de clase pintada. Horas en formato 24 h. */
export function Reloj({ franja }: { franja: [number, number] | null }) {
  const [desde, hasta] = franja ?? [0, 2];
  return (
    <svg aria-hidden viewBox="0 0 64 64" className="h-14 w-14">
      <circle cx="32" cy="32" r="29" fill="#fff" />
      <circle
        className="lz-reloj"
        style={m(0.3)}
        cx="32"
        cy="32"
        r="14.5"
        fill="none"
        stroke={ORO}
        strokeWidth="29"
        pathLength={12}
        strokeDasharray={`${hasta - desde} 12`}
        transform={`rotate(${(desde % 12) * 30 - 90} 32 32)`}
      />
      <circle
        cx="32"
        cy="32"
        r="29"
        fill="none"
        stroke={TINTA}
        strokeWidth="4"
      />
      <path
        d="M32 32V14"
        stroke={TINTA}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M32 32V20"
        stroke={TINTA}
        strokeWidth="4.5"
        strokeLinecap="round"
        transform={`rotate(${(desde % 12) * 30} 32 32)`}
      />
    </svg>
  );
}

/** Una persona por cupo. */
export function Cupos({ total }: { total: number }) {
  return (
    <div
      aria-hidden
      className="grid h-14 w-fit content-center gap-x-1.5 gap-y-1.5"
      style={{
        gridTemplateColumns: `repeat(${Math.ceil(total / 2)}, 0.875rem)`,
      }}
    >
      {Array.from({ length: total }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 16 25"
          className="lz-aparece h-6"
          style={m(0.2 + i * 0.05)}
          fill={TINTA}
        >
          <circle cx="8" cy="5.5" r="4.5" />
          <path d="M0 24v-4a8 8 0 0 1 16 0v4z" />
        </svg>
      ))}
    </div>
  );
}

// Cada idea grande es una cuadrícula de módulos; los marcados en `queda` son
// los que entran en la semana. Mismo orden que `ideas` en contenido.json.
const RECORTES: { modulos: LucideIcon[]; queda: number[] }[] = [
  {
    modulos: [
      Video,
      CreditCard,
      Star,
      Search,
      CalendarDays,
      MessageCircle,
      Users,
      Bell,
      ChartColumn,
    ],
    queda: [4],
  },
  {
    modulos: [
      Users,
      Package,
      Truck,
      CalendarDays,
      Bell,
      ChartColumn,
      CreditCard,
      Receipt,
      MapPin,
    ],
    queda: [7],
  },
  {
    modulos: [
      CreditCard,
      Wrench,
      Star,
      MapPin,
      Truck,
      MessageCircle,
      Bell,
      Users,
      ChartColumn,
    ],
    queda: [1],
  },
  {
    modulos: [
      MessageCircle,
      Heart,
      Bike,
      PawPrint,
      Video,
      MapPin,
      CreditCard,
      CalendarDays,
      Star,
    ],
    queda: [5],
  },
];

export function Recorte({ indice }: { indice: number }) {
  const { modulos, queda } = RECORTES[indice % RECORTES.length];
  let salida = 0;
  return (
    <AlVer>
      <div
        aria-hidden
        className="grid aspect-square grid-cols-3 gap-2 rounded-2xl bg-[#f6f1e7] p-3 sm:gap-2.5 sm:p-4"
      >
        {modulos.map((Icono, i) => {
          const esta = queda.includes(i);
          return (
            <span
              key={i}
              style={m(esta ? 1.3 : 0.4 + salida++ * 0.1)}
              className={`flex items-center justify-center rounded-lg border-2 ${
                esta
                  ? "lz-queda z-10 border-primary-400 bg-primary-400"
                  : "lz-se-va border-dashed border-[#171717]/20 text-[#171717]/25"
              }`}
            >
              <Icono className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.25} />
            </span>
          );
        })}
      </div>
    </AlVer>
  );
}

const trazo = {
  fill: "none",
  stroke: TINTA,
  strokeWidth: 4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

// Ilustraciones de "Es para ti si…", en el mismo orden que `paraQuien`.

/** La idea que da vueltas: un foco con su órbita. */
function IdeaDandoVueltas() {
  return (
    <svg
      aria-hidden
      viewBox="26 0 108 120"
      className="h-32 w-auto overflow-visible"
    >
      <g className="lz-gira" style={m(0.1)}>
        <circle
          cx="80"
          cy="60"
          r="52"
          {...trazo}
          strokeOpacity="0.25"
          strokeDasharray="3 11"
        />
        <circle cx="80" cy="8" r="7" fill={ORO} />
        <circle cx="80" cy="112" r="0.1" fill="none" />
      </g>
      <path
        d="M68 76c-7-5-11-12-11-20a23 23 0 0 1 46 0c0 8-4 15-11 20v7H68z"
        {...trazo}
        fill={ORO}
      />
      <path d="M70 91h20M74 99h12" {...trazo} />
    </svg>
  );
}

/** El problema repetido: teléfono y cuaderno en un ciclo. */
function ProblemaRepetido() {
  return (
    <svg aria-hidden viewBox="10 0 144 120" className="h-32 w-auto">
      <rect
        x="14"
        y="32"
        width="38"
        height="58"
        rx="7"
        {...trazo}
        fill="#fff"
      />
      <path d="M28 80h10" {...trazo} />
      <rect
        x="108"
        y="32"
        width="40"
        height="58"
        rx="5"
        {...trazo}
        fill="#fff"
      />
      <path d="M118 48h20M118 60h20M118 72h12" {...trazo} />
      <path
        className="lz-trazo"
        style={m(0.3, 0.8)}
        pathLength={1}
        d="M38 20C58 4 100 4 122 20"
        {...trazo}
        stroke={ORO}
        strokeWidth={6}
      />
      <path
        className="lz-aparece"
        style={m(1)}
        d="M124 6v16h-16"
        {...trazo}
        stroke={ORO}
        strokeWidth={6}
      />
      <path
        className="lz-trazo"
        style={m(1.1, 0.8)}
        pathLength={1}
        d="M122 102C100 118 58 118 38 102"
        {...trazo}
        stroke={ORO}
        strokeWidth={6}
      />
      <path
        className="lz-aparece"
        style={m(1.8)}
        d="M36 116v-16h16"
        {...trazo}
        stroke={ORO}
        strokeWidth={6}
      />
      <path d="M64 61h.1M80 61h.1M96 61h.1" {...trazo} strokeWidth={7} />
    </svg>
  );
}

/** Tú lo dices, Claude lo escribe: del mensaje a la pantalla. */
function TuLoDices() {
  return (
    <svg aria-hidden viewBox="8 0 146 120" className="h-32 w-auto">
      <path
        d="M20 10h64a10 10 0 0 1 10 10v22a10 10 0 0 1-10 10H40L26 64V52h-6a10 10 0 0 1-10-10V20a10 10 0 0 1 10-10z"
        {...trazo}
        fill={ORO}
      />
      <path
        className="lz-trazo"
        style={m(0.2, 0.5)}
        pathLength={1}
        d="M26 25h50"
        {...trazo}
      />
      <path
        className="lz-trazo"
        style={m(0.6, 0.4)}
        pathLength={1}
        d="M26 37h32"
        {...trazo}
      />
      <g className="lz-aparece" style={m(1)}>
        <rect
          x="58"
          y="42"
          width="92"
          height="70"
          rx="9"
          {...trazo}
          fill="#fff"
        />
        <path d="M58 60h92" {...trazo} />
        <path d="M72 76h40M72 88h26" {...trazo} strokeOpacity="0.3" />
        <rect x="112" y="84" width="26" height="15" rx="5" fill={ORO} />
      </g>
    </svg>
  );
}

const ILUSTRACIONES = [IdeaDandoVueltas, ProblemaRepetido, TuLoDices];

export function ParaQuien({ indice }: { indice: number }) {
  const Dibujo = ILUSTRACIONES[indice % ILUSTRACIONES.length];
  return (
    <AlVer>
      <Dibujo />
    </AlVer>
  );
}
