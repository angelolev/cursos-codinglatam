"use client";
import { useState } from "react";
import { Building2, Clock, FolderOpen, Gauge, Video } from "lucide-react";
import { AlVer } from "@/app/lanzalo/AlVer";
import { contenedor, foco, h2, m } from "./estilos";

const TINTA = "#171717";
const ORO = "#ecb033";
const linea = {
  fill: "none",
  stroke: TINTA,
  strokeWidth: 5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** Una persona de frente: `r` es el radio de la cabeza. */
function Persona({
  x,
  y,
  r,
  color = TINTA,
}: {
  x: number;
  y: number;
  r: number;
  color?: string;
}) {
  return (
    <g fill={color}>
      <circle cx={x} cy={y} r={r} />
      <path
        d={`M${x - r * 2} ${y + r * 3.6}a${r * 2} ${r * 2.2} 0 0 1 ${r * 4} 0z`}
      />
    </g>
  );
}

function Remoto() {
  return (
    <svg aria-hidden viewBox="0 0 480 330" className="block h-auto w-full">
      <rect
        x="10"
        y="10"
        width="460"
        height="282"
        rx="18"
        {...linea}
        fill="#fff"
      />
      <path d="M150 322h180M240 292v30" {...linea} />
      <g className="hm-aparece" style={m(0.1)}>
        <rect x="32" y="32" width="244" height="238" rx="12" fill={ORO} />
        <Persona x={154} y={118} r={36} />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={i}
            className="hm-voz"
            style={{ animationDelay: `${i * 0.13}s` }}
            x={48 + i * 11}
            y={48}
            width="6"
            height="20"
            rx="3"
            fill={TINTA}
          />
        ))}
      </g>
      {Array.from({ length: 6 }, (_, i) => {
        const x = 290 + (i % 2) * 84;
        const y = 32 + Math.floor(i / 2) * 82;
        return (
          <g key={i} className="hm-aparece" style={m(0.4 + i * 0.14)}>
            <rect x={x} y={y} width="74" height="74" rx="10" fill="#f6f1e7" />
            <Persona x={x + 37} y={y + 28} r={11} />
          </g>
        );
      })}
    </svg>
  );
}

function Presencial() {
  return (
    <svg aria-hidden viewBox="0 0 480 330" className="block h-auto w-full">
      <rect
        x="150"
        y="10"
        width="280"
        height="150"
        rx="14"
        {...linea}
        fill="#fff"
      />
      <path
        className="hm-trazo"
        style={m(0.4, 0.9)}
        pathLength={1}
        d="M182 126l52-44 44 24 58-60 60 22"
        {...linea}
        stroke={ORO}
        strokeWidth={9}
      />
      <g className="hm-sube" style={m(0.1)}>
        <Persona x={78} y={62} r={22} color={ORO} />
        <path d="M104 118l40-26" {...linea} stroke={ORO} strokeWidth={11} />
      </g>
      {Array.from({ length: 4 }, (_, i) => {
        const x = 66 + i * 116;
        return (
          <g key={i} className="hm-sube" style={m(0.5 + i * 0.15)}>
            <Persona x={x} y={206} r={17} />
            <rect
              x={x - 26}
              y={240}
              width="52"
              height="36"
              rx="5"
              fill="#fff"
              stroke={TINTA}
              strokeWidth="5"
            />
          </g>
        );
      })}
      <path d="M12 282h456M44 284v38M436 284v38" {...linea} />
    </svg>
  );
}

const MODOS = [
  {
    nombre: "Remoto",
    Icono: Video,
    Escena: Remoto,
    texto:
      "En vivo por videollamada, desde cualquier ciudad. Cada persona practica en su computadora y resuelve sus dudas al momento.",
  },
  {
    nombre: "Presencial",
    Icono: Building2,
    Escena: Presencial,
    texto:
      "Vamos a tus oficinas, en todo el Perú. El equipo practica junto, con el instructor en la sala.",
  },
];

const A_MEDIDA = [
  {
    Icono: FolderOpen,
    dato: "Tus casos",
    detalle: "Ejercicios hechos con tareas y documentos de tu empresa.",
  },
  {
    Icono: Gauge,
    dato: "Tu nivel",
    detalle: "Desde quien nunca usó IA hasta quien ya programa con ella.",
  },
  {
    Icono: Clock,
    dato: "Tu horario",
    detalle: "En horario de oficina o fuera de él.",
  },
];

export function Modalidad() {
  const [i, setI] = useState(0);
  const { Escena, texto } = MODOS[i];
  return (
    <section id="modalidad" className="scroll-mt-16 bg-white">
      <div
        className={`${contenedor} grid grid-cols-1 items-center gap-12 py-16 lg:grid-cols-2 lg:gap-20 lg:py-28`}
      >
        <div>
          <h2 className={h2}>
            Sesiones personalizadas, remotas o presenciales
          </h2>
          <ul className="mt-9 space-y-6">
            {A_MEDIDA.map(({ Icono, dato, detalle }) => (
              <li key={dato} className="flex gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary-400">
                  <Icono className="h-7 w-7" />
                </span>
                <span>
                  <span className="block text-xl font-extrabold leading-snug">
                    {dato}
                  </span>
                  <span className="block text-lg text-[#4a4a4a]">
                    {detalle}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div
            role="group"
            aria-label="Elige la modalidad"
            className="grid grid-cols-2 rounded-xl border-2 border-[#171717] bg-white p-1"
          >
            {MODOS.map(({ nombre, Icono }, n) => (
              <button
                key={nombre}
                type="button"
                aria-pressed={n === i}
                onClick={() => setI(n)}
                className={`flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-lg text-lg font-bold transition-colors ${foco} ${n === i ? "bg-[#171717] text-white" : "hover:bg-[#f6f1e7]"}`}
              >
                <Icono className="h-5 w-5" />
                {nombre}
              </button>
            ))}
          </div>
          <AlVer className="mt-8">
            <Escena key={i} />
          </AlVer>
          <p
            aria-live="polite"
            className="mt-6 min-h-[4lh] text-lg sm:min-h-[3lh]"
          >
            {texto}
          </p>
        </div>
      </div>
    </section>
  );
}
