import { Ban, Check } from "lucide-react";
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
function Asistente() {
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

/** De la hoja de cálculo al gráfico. */
function Reporte() {
  return (
    <svg aria-hidden viewBox="0 0 160 120" className="h-36 w-auto">
      <rect x="8" y="14" width="66" height="66" rx="6" {...trazo} fill="#fff" />
      <path d="M8 36h66M8 58h66M30 14v66M52 14v66" {...trazo} strokeWidth={3} />
      <path
        className="hm-trazo"
        style={m(0.2, 0.5)}
        pathLength={1}
        d="M41 90c0 16 14 14 26 14"
        {...trazo}
      />
      {[34, 56, 84].map((alto, i) => (
        <rect
          key={alto}
          className="hm-crece-y"
          style={m(0.6 + i * 0.15)}
          x={84 + i * 24}
          y={106 - alto}
          width="16"
          height={alto}
          rx="3"
          fill={i === 2 ? ORO : TINTA}
        />
      ))}
      <path d="M78 110h76" {...trazo} />
    </svg>
  );
}

/** El correo que sale solo a su hora. */
function SaleSolo() {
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

const TRES = [
  {
    Dibujo: Asistente,
    titulo: "Un asistente que conoce su área",
    texto: "Con sus documentos, sus procesos y su manera de escribir.",
  },
  {
    Dibujo: Reporte,
    titulo: "Excel, PDF y reportes resueltos",
    texto: "Analizan datos y resumen documentos largos sin copiar y pegar.",
  },
  {
    Dibujo: SaleSolo,
    titulo: "Tareas que salen a su hora",
    texto: "Reportes programados y correos que el mismo equipo automatiza.",
  },
];

// Altos de los lomos de la biblioteca; los dorados son los que se agregan.
const LOMOS = [72, 88, 64, 96, 80, 60, 92, 76, 84];

export function Resultados() {
  return (
    <section id="servicios" className="scroll-mt-16">
      <div className={`${contenedor} py-20 lg:py-28`}>
        <h2 className={`${h2} max-w-[18ch]`}>
          Lo que tu equipo ya hace al terminar
        </h2>
        <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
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

        <div className="mt-16 grid grid-cols-1 gap-5 lg:mt-20 lg:grid-cols-[1.35fr_1fr]">
          <div className="rounded-3xl bg-white p-7 sm:p-10">
            <h3 className="text-2xl font-extrabold">
              Reglas claras sobre los datos
            </h3>
            <p className="mt-2 text-lg text-[#4a4a4a]">
              Las definimos contigo antes de empezar. Por ejemplo:
            </p>
            <AlVer>
              <div className="mt-7 grid grid-cols-1 gap-7 sm:grid-cols-2">
                {[
                  {
                    nombre: "Se puede usar",
                    Icono: Check,
                    clase: "bg-primary-400",
                    datos: ["Plantillas", "Procedimientos", "Borradores"],
                  },
                  {
                    nombre: "Nunca se sube",
                    Icono: Ban,
                    clase: "bg-[#171717] text-white",
                    datos: ["Contraseñas", "Datos de clientes", "Planillas"],
                  },
                ].map(({ nombre, Icono, clase, datos }, g) => (
                  <div key={nombre}>
                    <p className="flex items-center gap-2 text-lg font-bold">
                      <Icono className="h-5 w-5" strokeWidth={3} />
                      {nombre}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {datos.map((d, i) => (
                        <li
                          key={d}
                          style={m(0.2 + g * 0.4 + i * 0.12)}
                          className={`hm-aparece rounded-lg px-3.5 py-2 text-base font-bold ${clase}`}
                        >
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </AlVer>
          </div>

          <div className="flex flex-col justify-between gap-8 rounded-3xl bg-primary-400 p-7 sm:p-10">
            <div>
              <h3 className="text-2xl font-extrabold">
                Una biblioteca que se queda en la empresa
              </h3>
              <p className="mt-2 text-lg">
                Plantillas y procesos que todos reutilizan, aunque alguien
                cambie de puesto.
              </p>
            </div>
            <AlVer>
              <div
                aria-hidden
                className="flex h-24 items-end gap-1.5 border-b-4 border-[#171717]"
              >
                {LOMOS.map((alto, i) => (
                  <span
                    key={i}
                    style={{ ...m(0.1 + i * 0.09), height: `${alto}%` }}
                    className={`hm-crece-y flex-1 rounded-t-sm ${i % 3 === 1 ? "bg-white" : "bg-[#171717]"}`}
                  />
                ))}
              </div>
            </AlVer>
          </div>
        </div>
      </div>
    </section>
  );
}
