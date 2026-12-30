import { m } from "@/components/home/estilos";

// Dibujos de la landing, con el mismo trazo que los del inicio (Resultados.tsx).

const TINTA = "#171717";
const ORO = "#ecb033";
const trazo = {
  fill: "none",
  stroke: TINTA,
  strokeWidth: 4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;
const lienzo = {
  "aria-hidden": true,
  viewBox: "0 0 160 120",
  className: "h-36 w-auto",
} as const;

/** Una pieza gráfica y el lápiz que la termina. */
export function TuMarca() {
  return (
    <svg {...lienzo}>
      <rect x="12" y="12" width="92" height="96" rx="8" {...trazo} fill="#fff" />
      <g className="hm-aparece" style={m(0.2)}>
        <circle cx="46" cy="48" r="19" fill={ORO} />
        <path d="M66 74l16-26 16 26z" fill={TINTA} />
      </g>
      <path
        className="hm-trazo"
        style={m(0.5, 0.5)}
        pathLength={1}
        d="M28 90h48"
        {...trazo}
      />
      <g className="hm-sube" style={m(0.8)}>
        <path d="M96 92l5-20 38-38 15 15-38 38z" {...trazo} fill={ORO} />
        <path d="M129 44l15 15" {...trazo} />
      </g>
    </svg>
  );
}

/** El catálogo en el navegador y el pedido que llega al chat. */
export function TuCatalogo() {
  return (
    <svg {...lienzo}>
      <rect x="8" y="10" width="108" height="84" rx="8" {...trazo} fill="#fff" />
      <path d="M8 30h108M20 20h.1M32 20h.1" {...trazo} />
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          className="hm-aparece"
          style={m(0.2 + i * 0.15)}
          x={20 + i * 30}
          y="42"
          width="24"
          height="26"
          rx="4"
          fill={i === 1 ? ORO : TINTA}
        />
      ))}
      <path d="M20 80h36" {...trazo} />
      <g className="hm-aparece" style={m(0.8)}>
        <path
          d="M98 60h44a10 10 0 0 1 10 10v20a10 10 0 0 1-10 10h-10l-14 13v-13H98a10 10 0 0 1-10-10V70a10 10 0 0 1 10-10z"
          {...trazo}
          fill={ORO}
        />
        <path d="M106 80l9 9 19-18" {...trazo} />
      </g>
    </svg>
  );
}

/** El teléfono con el aviso de cada mañana. */
export function TeAvisa() {
  return (
    <svg {...lienzo}>
      <rect x="22" y="8" width="62" height="104" rx="11" {...trazo} fill="#fff" />
      <path d="M46 100h14" {...trazo} />
      <g className="hm-sube" style={m(0.3)}>
        <rect x="44" y="26" width="104" height="44" rx="9" {...trazo} fill={ORO} />
        <circle cx="66" cy="48" r="8" {...trazo} />
        <path
          d="M66 32v-1M66 65v-1M50 48h-1M83 48h-1"
          {...trazo}
          strokeWidth={3}
        />
        <path d="M96 42h38M96 55h24" {...trazo} />
      </g>
      <path
        className="hm-trazo"
        style={m(0.9, 0.4)}
        pathLength={1}
        d="M36 84h24"
        {...trazo}
      />
    </svg>
  );
}

/** Las ocho fechas del curso: martes y jueves, cuatro semanas. */
export function Fechas({ dias }: { dias: number[] }) {
  return (
    <div aria-hidden className="grid grid-flow-col grid-rows-2 gap-1">
      {dias.map((dia, i) => (
        <span
          key={dia}
          style={m(0.1 + i * 0.08)}
          className="hm-aparece flex h-[1.625rem] w-9 items-center justify-center rounded-md bg-primary-400 text-base font-extrabold leading-none"
        >
          {dia}
        </span>
      ))}
    </div>
  );
}
