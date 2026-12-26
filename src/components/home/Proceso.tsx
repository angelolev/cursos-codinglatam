import { AlVer } from "@/app/lanzalo/AlVer";
import { contenedor, h2, m } from "./estilos";

const ORO = "#ecb033";
const trazo = {
  fill: "none",
  stroke: "#171717",
  strokeWidth: 4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;
const marco = {
  "aria-hidden": true,
  viewBox: "0 0 140 100",
  className: "h-28 w-auto",
} as const;

function Conversar() {
  return (
    <svg {...marco}>
      <path
        d="M14 8h56a9 9 0 0 1 9 9v22a9 9 0 0 1-9 9H36L22 60V48h-8a9 9 0 0 1-9-9V17a9 9 0 0 1 9-9z"
        {...trazo}
      />
      <path d="M22 22h40M22 34h24" {...trazo} />
      <g className="hm-aparece" style={m(0.5)}>
        <path
          d="M94 40h32a9 9 0 0 1 9 9v18a9 9 0 0 1-9 9h-4v13L108 76H94a9 9 0 0 1-9-9V49a9 9 0 0 1 9-9z"
          fill={ORO}
          stroke={ORO}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <path d="M101 58l7 7 13-14" {...trazo} stroke="#171717" />
      </g>
    </svg>
  );
}

function Disenar() {
  return (
    <svg {...marco}>
      <rect x="10" y="8" width="68" height="84" rx="7" {...trazo} />
      {[28, 44, 60].map((y, i) => (
        <path
          key={y}
          className="hm-trazo"
          style={m(0.3 + i * 0.3, 0.4)}
          pathLength={1}
          d={`M24 ${y}h${i === 2 ? 22 : 40}`}
          {...trazo}
        />
      ))}
      <path
        d="M62 78l4-16 44-44 12 12-44 44z"
        fill={ORO}
        stroke="#171717"
        strokeWidth={4}
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Practicar() {
  return (
    <svg {...marco}>
      <rect x="32" y="6" width="76" height="46" rx="6" {...trazo} />
      <path
        className="hm-trazo"
        style={m(0.4, 0.7)}
        pathLength={1}
        d="M44 40l14-14 12 8 24-18"
        {...trazo}
        stroke={ORO}
        strokeWidth={6}
      />
      {[26, 70, 114].map((x, i) => (
        <g key={x} className="hm-sube" style={m(0.1 + i * 0.15)}>
          <circle cx={x} cy="68" r="8" fill={i === 1 ? ORO : "#171717"} />
          <path
            d={`M${x - 16} 96a16 16 0 0 1 32 0z`}
            fill={i === 1 ? ORO : "#171717"}
          />
        </g>
      ))}
    </svg>
  );
}

function Acompanar() {
  return (
    <svg {...marco}>
      <rect x="22" y="14" width="96" height="78" rx="7" {...trazo} />
      <path d="M22 36h96M46 6v16M94 6v16" {...trazo} />
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          className="hm-aparece"
          style={m(0.3 + i * 0.25)}
          x={36 + i * 26}
          y="52"
          width="17"
          height="17"
          rx="4"
          fill={ORO}
        />
      ))}
      <path d="M38 81h.1M64 81h.1M90 81h.1" {...trazo} strokeWidth={6} />
    </svg>
  );
}

const PASOS = [
  {
    Dibujo: Conversar,
    titulo: "Escuchamos",
    texto:
      "En 30 minutos nos cuentas cómo trabaja tu equipo y qué tareas le quitan más tiempo.",
  },
  {
    Dibujo: Disenar,
    titulo: "Adaptamos",
    texto:
      "Elegimos los casos y preparamos los ejercicios con documentos de tu empresa.",
  },
  {
    Dibujo: Practicar,
    titulo: "Practicamos",
    texto:
      "En cada clase, tu equipo resuelve una tarea real de principio a fin, con el instructor.",
  },
  {
    Dibujo: Acompanar,
    titulo: "Acompañamos",
    texto:
      "Vemos qué se está usando, resolvemos dudas y te entregamos un informe final.",
  },
];

export function Proceso() {
  return (
    <section id="proceso" className="scroll-mt-16 bg-white">
      <div className={`${contenedor} py-16 lg:py-28`}>
        <h2 className={`${h2} max-w-[22ch]`}>
          Cuatro pasos para que la IA se quede en tu equipo
        </h2>

        <ol className="relative mt-14 grid grid-cols-1 gap-14 pl-10 lg:grid-cols-4 lg:gap-8 lg:pl-0 lg:pt-16">
          <li
            aria-hidden
            className="absolute bottom-0 left-[9px] top-0 w-1 rounded-full bg-[#171717]/15 lg:bottom-auto lg:left-0 lg:right-0 lg:top-[9px] lg:h-1 lg:w-auto"
          >
            <span className="hm-riel block h-full w-full rounded-full bg-primary-400" />
          </li>
          {PASOS.map(({ Dibujo, titulo, texto }) => (
            <li key={titulo} className="relative">
              <span
                aria-hidden
                className="absolute -left-10 top-0 h-[22px] w-[22px] rounded-full border-4 border-white bg-[#171717] lg:-top-16 lg:left-0"
              />
              <AlVer>
                <Dibujo />
              </AlVer>
              <h3 className="mt-6 text-2xl font-extrabold">{titulo}</h3>
              <p className="mt-2 max-w-[32ch] text-lg text-[#4a4a4a]">
                {texto}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
