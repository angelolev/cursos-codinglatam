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

const MARANA =
  "M162 155C160.4 156.5 157.3 162 153.7 164.6C150 167.3 145.2 169.6 140 170.7C134.9 171.8 128.8 172.2 123 171.4C117.2 170.6 110.8 168.7 105.3 166.0C99.8 163.2 94.4 159.3 90.1 154.9C85.9 150.5 82.3 145 80 139.6C77.8 134.3 76.6 128.1 76.5 122.6C76.5 117.1 77.7 111.3 79.7 106.4C81.6 101.5 84.8 96.9 88.2 93.3C91.6 89.7 95.9 86.8 100 84.8C104 82.8 108.5 81.7 112.4 81.3C116.3 80.9 120.1 81.5 123.2 82.5C126.3 83.4 128.9 85.2 130.9 87.0C132.8 88.9 134.2 91.3 134.9 93.7C135.7 96 135.8 98.7 135.6 101.2C135.3 103.8 134.5 106.4 133.4 109.0C132.3 111.5 130.9 114.1 129.2 116.6C127.4 119.2 125.4 121.7 123.1 124.2C120.7 126.7 118.1 129.2 115 131.5C111.9 133.8 108.5 136.2 104.6 138.1C100.7 140 96.3 141.8 91.7 142.9C87 144 81.8 144.9 76.8 144.7C71.7 144.6 66.2 143.8 61.4 142.1C56.6 140.3 51.7 137.7 48.1 134.3C44.5 130.9 41.2 126.4 39.8 121.6C38.3 116.9 37.9 111.1 39.3 105.7C40.8 100.3 43.9 94.2 48.6 89.2C53.3 84.3 60.1 79.2 67.7 76.0C75.3 72.7 85 70.4 94.3 69.8C103.6 69.1 114.2 69.8 123.7 72.1C133.1 74.3 143 78.3 150.9 83.2C158.9 88.1 166.3 94.7 171.5 101.4C176.6 108.2 180.3 116.3 181.9 123.8C183.5 131.2 183 139.4 181 146.2C179 153 174.8 159.7 169.9 164.8C164.9 169.9 158.1 174 151.4 176.6C144.7 179.1 136.7 180.3 129.7 180.1C122.6 179.9 115.1 178.1 109 175.6C102.8 173 97.1 169 92.7 164.7C88.4 160.5 85 155.2 82.8 150.1C80.6 145 79.7 139.3 79.6 134.2C79.5 129.1 80.6 124 82.1 119.4C83.6 114.9 86.1 110.7 88.7 107.0C91.3 103.3 94.4 100.1 97.6 97.3C100.8 94.6 104.3 92.3 107.8 90.4C111.3 88.4 114.9 86.9 118.6 85.8C122.3 84.7 126.2 83.9 130.1 83.6C134 83.4 138.1 83.4 142.1 84.2C146.2 85 150.5 86.2 154.4 88.2C158.2 90.3 162.3 93 165.5 96.5C168.7 99.9 171.7 104.3 173.5 109.1C175.3 113.9 176.5 119.6 176.1 125.3C175.7 131.1 174.2 137.6 171.1 143.5C168.1 149.4 163.5 155.7 157.7 160.7C151.9 165.8 144.3 170.7 136.3 174.0C128.3 177.2 118.8 179.6 109.7 180.3C100.5 181 90.4 180.3 81.6 178.1C72.8 175.9 63.8 172 56.9 167.2C49.9 162.4 43.7 155.9 39.8 149.3C35.9 142.7 33.7 134.8 33.5 127.6C33.3 120.4 35.3 112.7 38.8 106.2C42.2 99.7 48 93.5 54.2 88.9C60.5 84.3 68.7 80.6 76.5 78.6C84.3 76.6 93.3 76 101.1 76.6C108.9 77.3 117 79.6 123.4 82.5C129.9 85.5 135.7 89.9 139.9 94.3C144.1 98.7 147 104.1 148.5 109.0C150.1 113.9 150.1 119.3 149.2 123.7C148.3 128.2 146 132.5 143.3 136.0C140.6 139.4 136.7 142.3 133 144.3C129.2 146.4 124.8 147.7 120.7 148.5C116.6 149.2 112.3 149.2 108.3 148.9C104.3 148.6 100.4 147.6 96.7 146.5C93.1 145.3 89.6 143.7 86.4 141.9C83.1 140 80 137.9 77.1 135.5C74.3 133.1 71.5 130.4 69.2 127.3C66.9 124.2 64.6 120.7 63.1 116.9C61.6 113.1 60.4 108.8 60.3 104.4C60.1 100 60.6 95.1 62.3 90.4C64 85.8 66.7 80.7 70.7 76.5C74.6 72.2 79.9 67.9 86.1 64.8C92.2 61.8 99.8 59.1 107.6 58.1C115.4 57 118 53.9 132.9 58.5C147.8 63.2 182 72.4 197 86.0C212 99.6 215.8 133.1 223 140.0C230.2 146.9 234.3 133 240 127.5C245.7 122.1 251.3 112.2 257 107.3C262.7 102.5 268.3 98.7 274 98.5";
const ONDA =
  "M274 99C279.7 98.4 285.3 102.8 291 106.5C296.7 110.2 302.3 117.2 308 120.7C313.7 124.2 319.3 127 325 127.4C330.7 127.7 336.3 124.9 342 122.7C347.7 120.5 353.3 116.1 359 114.0C364.7 111.9 370.3 110.3 376 110.0C381.7 109.7 387.3 111.3 393 112.4C398.7 113.5 404.3 115.6 410 116.5C415.7 117.4 421.3 117.7 427 117.8C432.7 117.8 438.3 116.9 444 116.6C449.7 116.3 455.3 116.1 461 116.0C466.7 115.9 472.3 116 478 116.0C483.7 116 489.3 116 495 116.0C500.7 116 506.5 115.8 512 116.0C517.5 116.2 521.8 114.7 528 117.0C534.2 119.3 544 123.8 549 130.0C554 136.2 556.5 144 558 154.0C559.5 164 558 177.7 558 190.0C558 202.3 558 221.7 558 228";
const NODOS = [
  { dia: "Lun", x: 274, y: 99, d: 1.45 },
  { dia: "Mar", x: 342, y: 123, d: 1.7 },
  { dia: "Mié", x: 427, y: 118, d: 1.95 },
  { dia: "Jue", x: 512, y: 116, d: 2.2 },
];

/** Portada: la idea enredada se desenreda en cinco días y dibuja el producto. */
export function DeIdeaAProducto() {
  return (
    <svg
      viewBox="12 38 588 522"
      role="img"
      aria-label="Una línea enredada, tu idea, se va ordenando de lunes a jueves y el viernes se convierte en la ventana de un producto publicado."
      className="h-auto w-full overflow-visible"
      fontSize="20"
      fontWeight="700"
      fill={TINTA}
    >
      <path
        className="lz-aparece"
        style={m(3.2)}
        fill="#fff"
        d="M558 228V516a24 24 0 0 1-24 24H64a24 24 0 0 1-24-24V252a24 24 0 0 1 24-24z"
      />
      <g
        fill="none"
        stroke={TINTA}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          className="lz-trazo"
          style={{ ...m(0.2, 1.3), "--curva": "linear" } as CSSProperties}
          pathLength={1}
          d={MARANA}
        />
        <path
          className="lz-trazo"
          style={{ ...m(1.5, 1.1), "--curva": "linear" } as CSSProperties}
          pathLength={1}
          d={ONDA}
        />
        <path
          className="lz-trazo"
          style={m(2.6, 1)}
          pathLength={1}
          d="M558 228V516a24 24 0 0 1-24 24H64a24 24 0 0 1-24-24V252a24 24 0 0 1 24-24H558"
        />
      </g>
      <text x="108" y="212" textAnchor="middle">
        Tu idea
      </text>

      {/* Lo que hay dentro de la ventana */}
      <g className="lz-aparece" style={m(3.3)}>
        <circle cx="68" cy="253" r="5" fillOpacity="0.2" />
        <circle cx="86" cy="253" r="5" fillOpacity="0.2" />
        <circle cx="104" cy="253" r="5" fillOpacity="0.2" />
        <rect
          x="126"
          y="241"
          width="230"
          height="24"
          rx="12"
          fillOpacity="0.07"
        />
        <rect x="42" y="277" width="514" height="3" fillOpacity="0.1" />
      </g>
      <g className="lz-sube" style={m(3.5)}>
        <text x="76" y="342" fontSize="38" fontWeight="800" letterSpacing="-1">
          Tu auto está listo
        </text>
      </g>
      {["Recibido", "Reparación", "Listo"].map((e, i) => (
        <g key={e}>
          <rect
            className="lz-llena"
            style={m(3.7 + i * 0.25, 0.35)}
            x={76 + i * 150}
            y="372"
            width="138"
            height="11"
            rx="5.5"
            fill={ORO}
          />
          <text
            className="lz-sube"
            style={m(3.75 + i * 0.25)}
            x={76 + i * 150}
            y="409"
            fontSize="18"
            fontWeight="600"
          >
            {e}
          </text>
        </g>
      ))}
      <g className="lz-aparece" style={m(4)}>
        <g className="lz-clic" style={m(5.3)}>
          <rect x="76" y="440" width="236" height="58" rx="12" />
          <text x="194" y="476" textAnchor="middle" fill="#fff">
            Escribir al taller
          </text>
        </g>
      </g>
      <path
        className="lz-cursor"
        style={m(4.4)}
        d="M284 474l34 13-15 6-6 15z"
        fill="#fff"
        stroke={TINTA}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <g className="lz-aparece" style={m(5.5)}>
        <rect x="392" y="504" width="192" height="54" rx="27" fill={ORO} />
        <path
          d="M419 532l8 8 15-17"
          fill="none"
          stroke={TINTA}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="454" y="538">
          Publicado
        </text>
      </g>

      {/* Los cinco días */}
      {NODOS.map((n) => (
        <g key={n.dia} className="lz-aparece" style={m(n.d)}>
          <circle
            cx={n.x}
            cy={n.y}
            r="11"
            fill={ORO}
            stroke={TINTA}
            strokeWidth="5"
          />
          <text x={n.x} y="72" textAnchor="middle">
            {n.dia}
          </text>
        </g>
      ))}
      <g className="lz-aparece" style={m(2.55)}>
        <circle
          cx="558"
          cy="228"
          r="13"
          fill={ORO}
          stroke={TINTA}
          strokeWidth="5"
        />
        <text x="540" y="204" textAnchor="end">
          Vie
        </text>
      </g>
    </svg>
  );
}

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
    <svg aria-hidden viewBox="26 0 108 120" className="h-32 w-auto">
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
