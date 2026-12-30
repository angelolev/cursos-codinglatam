import { AlVer } from "@/app/lanzalo/AlVer";
import { contenedor, h2, m } from "./estilos";

const TINTA = "#171717";
const ORO = "#ecb033";
const trazo = {
  fill: "none",
  stroke: TINTA,
  strokeWidth: 4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** Un asistente que ya leyó los documentos del área. */
export function Asistente() {
  return (
    <svg aria-hidden viewBox="0 0 160 120" className="h-36 w-auto">
      {[0, 1, 2].map((i) => (
        <g key={i} className="hm-sube" style={m(0.1 + i * 0.15)}>
          <rect
            x={14 + i * 12}
            y={16 + i * 12}
            width="58"
            height="74"
            rx="6"
            {...trazo}
            fill={i === 2 ? ORO : "#fff"}
          />
        </g>
      ))}
      <path d="M50 58h30M50 72h30M50 86h16" {...trazo} />
      <g className="hm-aparece" style={m(0.7)}>
        <path
          d="M98 14h42a10 10 0 0 1 10 10v22a10 10 0 0 1-10 10h-24l-14 13V56h-4a10 10 0 0 1-10-10V24a10 10 0 0 1 10-10z"
          {...trazo}
          fill="#fff"
        />
        <path d="M104 35l9 9 20-19" {...trazo} />
      </g>
    </svg>
  );
}

/** El correo que sale solo a su hora. */
export function SaleSolo() {
  return (
    <svg aria-hidden viewBox="0 0 160 120" className="h-36 w-auto">
      <circle cx="46" cy="58" r="36" {...trazo} fill="#fff" />
      <g className="hm-gira" style={m(0.1)}>
        <circle cx="46" cy="58" r="30" fill="none" />
        <path d="M46 58V36" {...trazo} />
      </g>
      <path d="M46 58l14 9" {...trazo} />
      {[0, 1].map((i) => (
        <g key={i} className="hm-sube" style={m(0.8 + i * 0.25)}>
          <rect
            x={88 + i * 8}
            y={18 + i * 46}
            width="58"
            height="38"
            rx="5"
            {...trazo}
            fill={i ? ORO : "#fff"}
          />
          <path d={`M${92 + i * 8} ${23 + i * 46}l25 18 25-18`} {...trazo} />
        </g>
      ))}
    </svg>
  );
}

/** Lo que se usa y lo que nunca se sube. */
function Reglas() {
  return (
    <svg aria-hidden viewBox="0 0 160 120" className="h-36 w-auto">
      <path
        d="M58 8l46 14v34c0 28-20 46-46 56-26-10-46-28-46-56V22z"
        {...trazo}
        fill="#fff"
      />
      <path
        className="hm-trazo"
        style={m(0.4, 0.5)}
        pathLength={1}
        d="M38 58l14 14 28-30"
        {...trazo}
        strokeWidth={7}
      />
      <g className="hm-aparece" style={m(0.9)}>
        <path d="M112 70V58a14 14 0 0 1 28 0v12" {...trazo} />
        <rect
          x="102"
          y="70"
          width="48"
          height="38"
          rx="6"
          {...trazo}
          fill={ORO}
        />
        <path d="M126 86v8" {...trazo} />
      </g>
    </svg>
  );
}

const TRES = [
  {
    Dibujo: SaleSolo,
    titulo: "Menos trabajo repetitivo",
    texto:
      "Los correos, reportes y documentos de siempre toman menos tiempo, y tu equipo se dedica a lo que pide criterio.",
  },
  {
    Dibujo: Asistente,
    titulo: "Personas que ya saben usarla",
    texto:
      "Cada una sale con un asistente que conoce sus documentos, no solo con teoría.",
  },
  {
    Dibujo: Reglas,
    titulo: "IA con reglas claras",
    texto:
      "Definimos contigo qué información se puede usar y cuál nunca se sube.",
  },
];

export function Resultados() {
  return (
    <section id="servicios" className="scroll-mt-16">
      <div className={`${contenedor} py-16 lg:py-28`}>
        <h2 className={h2}>Lo que gana tu empresa</h2>
        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
          {TRES.map(({ Dibujo, titulo, texto }) => (
            <div key={titulo}>
              <AlVer>
                <Dibujo />
              </AlVer>
              <h3 className="mt-6 text-xl font-extrabold leading-snug text-balance lg:text-2xl">
                {titulo}
              </h3>
              <p className="mt-2 max-w-[34ch] text-lg text-[#4a4a4a]">
                {texto}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
