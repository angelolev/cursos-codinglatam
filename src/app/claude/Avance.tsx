"use client";
import { useEffect, useRef, useState } from "react";
import {
  CalendarDays,
  Check,
  Leaf,
  ListTodo,
  Mail,
  Pause,
  Play,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/claude-brochure/primitives";
import { foco, m } from "@/components/home/estilos";

// Portada: el camino de 0 a 100. La barra avanza con las clases y debajo se ve
// lo que el alumno le escribe a Claude ese día y lo que obtiene. Avanza sola;
// solo se puede pausar. Misma familia que Trabajo.tsx (inicio).

// La respuesta empieza cuando el pedido ya se terminó de escribir.
const R = 1.5;

function Dashboard() {
  const dias: [string, number][] = [
    ["L", 38],
    ["M", 46],
    ["M", 42],
    ["J", 58],
    ["V", 74],
    ["S", 100],
  ];
  return (
    <div className="grid h-full grid-cols-[1.35fr_1fr] items-end gap-5">
      <ul className="flex h-full items-end gap-2 border-b-[3px] border-[#171717] sm:gap-3">
        {dias.map(([dia, alto], i) => (
          <li
            key={i}
            style={{ ...m(R + i * 0.1), height: `${alto}%` }}
            className={`hm-crece-y flex flex-1 items-end justify-center rounded-t-md pb-1 text-sm font-extrabold ${alto === 100 ? "bg-primary-400" : "bg-[#171717] text-white"}`}
          >
            {dia}
          </li>
        ))}
      </ul>
      <p
        style={m(R + 0.8)}
        className="hm-sube self-center text-base font-extrabold leading-snug sm:text-xl"
      >
        El sábado vendes más del doble que el lunes.
      </p>
    </div>
  );
}

function Respuesta() {
  return (
    <div className="space-y-3 text-sm font-semibold leading-snug sm:text-base">
      <p className="w-fit max-w-[80%] rounded-2xl rounded-tl-none bg-[#f6f1e7] px-4 py-2.5">
        Hola, ¿cuánto cuesta y cuándo me llega?
      </p>
      <p
        style={m(R + 0.2)}
        className="hm-sube ml-auto w-fit max-w-[88%] rounded-2xl rounded-tr-none bg-primary-400 px-4 py-2.5"
      >
        ¡Hola, Rosa! Cuesta S/ 85 con envío incluido. Si lo pides hoy, te llega
        mañana antes de las 6.
      </p>
    </div>
  );
}

// Colores de la marca inventada del ejemplo, no de Coding Latam.
const VERDE = "#1f5c4a";
const MARCA = [VERDE, "#8fbf9f", "#f3d9c4", "#e2724b"];

function Marca() {
  return (
    <div className="grid h-full grid-cols-[1fr_1fr_1.1fr] gap-3 sm:gap-4">
      <span
        style={{ ...m(R), backgroundColor: MARCA[2] }}
        className="hm-aparece flex items-center justify-center rounded-xl"
      >
        <Leaf
          className="h-12 w-12 sm:h-16 sm:w-16"
          style={{ color: VERDE }}
          strokeWidth={2}
        />
      </span>
      <span className="grid grid-cols-2 gap-2">
        {MARCA.map((color, i) => (
          <span
            key={color}
            style={{ ...m(R + 0.3 + i * 0.12), backgroundColor: color }}
            className="hm-aparece rounded-lg"
          />
        ))}
      </span>
      <span
        style={{ ...m(R + 0.9), backgroundColor: VERDE }}
        className="hm-sube flex flex-col justify-between rounded-xl p-3 text-white sm:p-4"
      >
        <Leaf className="h-6 w-6" style={{ color: MARCA[2] }} />
        <span className="text-base font-extrabold leading-tight sm:text-xl">
          Plantas que sí sobreviven
        </span>
      </span>
    </div>
  );
}

function Catalogo() {
  const productos: [string, string, string][] = [
    ["Potus", "S/ 25", MARCA[1]],
    ["Monstera", "S/ 60", MARCA[2]],
    ["Cactus", "S/ 15", "#f0c9b8"],
  ];
  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <ul className="grid flex-1 grid-cols-3 gap-2 sm:gap-3">
        {productos.map(([nombre, precio, color], i) => (
          <li key={nombre} style={m(R + i * 0.15)} className="hm-sube flex flex-col">
            <span
              style={{ backgroundColor: color }}
              className="flex flex-1 items-center justify-center rounded-lg"
            >
              <Leaf className="h-7 w-7" style={{ color: VERDE }} />
            </span>
            <span className="mt-1.5 flex flex-wrap justify-between gap-x-2 text-sm font-bold leading-tight">
              {nombre} <span>{precio}</span>
            </span>
          </li>
        ))}
      </ul>
      <p
        style={m(R + 0.7)}
        className="hm-aparece flex items-center justify-center gap-2 rounded-lg bg-[#171717] py-2 text-sm font-bold text-white sm:text-base"
      >
        <WhatsAppIcon className="h-4 w-4" />
        Enviar pedido por WhatsApp
      </p>
    </div>
  );
}

function Manana() {
  const filas = [
    { Icono: Mail, texto: "2 correos por responder", estado: "Borrador listo" },
    { Icono: CalendarDays, texto: "Reunión a las 10:00", estado: "Resumen listo" },
    { Icono: ListTodo, texto: "Cotización por enviar", estado: "¿La apruebas?" },
  ];
  return (
    <ul className="space-y-2">
      {filas.map(({ Icono, texto, estado }, i) => (
        <li
          key={texto}
          style={m(R + i * 0.22)}
          className={`hm-sube flex items-center gap-3 rounded-lg px-3 py-2 text-sm sm:text-base ${i === 2 ? "bg-primary-400" : "bg-[#f6f1e7]"}`}
        >
          <Icono className="h-5 w-5 shrink-0" strokeWidth={2.25} />
          <span className="min-w-0 flex-1 font-bold leading-tight">{texto}</span>
          <span className="flex shrink-0 items-center gap-1 text-xs font-bold sm:text-sm">
            {i < 2 && <Check className="h-4 w-4" strokeWidth={3.5} />}
            {estado}
          </span>
        </li>
      ))}
    </ul>
  );
}

const PASOS = [
  {
    clase: 3,
    pide: "Analiza mi Excel de ventas y muéstrame lo más importante.",
    titulo: "Tu dashboard de ventas",
    Resultado: Dashboard,
  },
  {
    clase: 4,
    pide: "Una clienta pregunta por precio y entrega. Respóndele con mi tono.",
    titulo: "Tu asistente de atención",
    Resultado: Respuesta,
  },
  {
    clase: 5,
    pide: "Diseña mi logo, elige los colores y arma un post con mi marca.",
    titulo: "Tu marca",
    Resultado: Marca,
  },
  {
    clase: 7,
    pide: "Crea mi catálogo web, y que los pedidos lleguen a mi WhatsApp.",
    titulo: "Tu catálogo web",
    Resultado: Catalogo,
  },
  {
    clase: 8,
    pide: "Cada mañana revisa mi correo y mi calendario, y prepárame lo pendiente.",
    titulo: "Tu agente, cada mañana",
    Resultado: Manana,
  },
];
const CLASES = 8;
const PAUSA = 7000;

export function Avance() {
  const [indice, setIndice] = useState(0);
  const [avanza, setAvanza] = useState(false);
  const [visible, setVisible] = useState(false);
  const caja = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = caja.current;
    if (!el) return;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      setAvanza(true);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.3,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!avanza || !visible) return;
    const id = setTimeout(() => setIndice((indice + 1) % PASOS.length), PAUSA);
    return () => clearTimeout(id);
  }, [avanza, visible, indice]);

  const { clase, pide, titulo, Resultado } = PASOS[indice];
  const Icono = avanza ? Pause : Play;

  return (
    <figure ref={caja} className="w-full">
      <figcaption className="flex items-center justify-between gap-4">
        <span className="text-lg">
          Un ejemplo de la{" "}
          <strong key={indice} className="hm-palabra font-extrabold">
            clase {clase}
          </strong>
        </span>
        <button
          type="button"
          onClick={() => setAvanza(!avanza)}
          aria-label={avanza ? "Pausar los ejemplos" : "Reproducir los ejemplos"}
          className={`-mr-3 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-[#4a4a4a] hover:text-[#171717] ${foco}`}
        >
          <Icono className="h-4 w-4" strokeWidth={2.5} />
        </button>
      </figcaption>

      {/* De 0 a 100: un tramo por clase. */}
      <div aria-hidden className="mt-3 flex items-center gap-3 sm:gap-4">
        <span className="text-3xl font-extrabold leading-none sm:text-4xl">0</span>
        <span className="grid flex-1 grid-cols-8 gap-1 sm:gap-1.5">
          {Array.from({ length: CLASES }, (_, i) => (
            <span
              key={i}
              className="h-5 overflow-hidden rounded-[5px] border-2 border-[#171717] bg-white sm:h-6"
            >
              <span
                style={{ transitionDelay: i < clase ? `${i * 60}ms` : "0ms" }}
                className={`block h-full origin-left bg-primary-400 transition-transform duration-300 motion-reduce:transition-none ${i < clase ? "scale-x-100" : "scale-x-0"}`}
              />
            </span>
          ))}
        </span>
        <span className="text-3xl font-extrabold leading-none sm:text-4xl">
          100
        </span>
      </div>

      <div key={indice} className="mt-6">
        <p className="min-h-[7.25rem] rounded-2xl rounded-bl-none bg-[#171717] p-4 text-base font-semibold leading-snug text-white sm:min-h-[7rem] sm:p-5 sm:text-lg">
          <span className="mb-1 block text-sm font-bold text-primary-400">
            Tú le escribes a Claude
          </span>
          {pide.split(" ").map((palabra, i) => (
            <span key={i} style={m(0.3 + i * 0.07)} className="hm-palabra">
              {palabra}{" "}
            </span>
          ))}
        </p>

        <div className="relative mt-4 rounded-2xl border-[3px] border-[#171717] bg-white p-4 sm:border-4 sm:p-6">
          <p className="mb-4 text-lg font-extrabold leading-tight sm:text-xl">
            {titulo}
          </p>
          <div className="flex h-[10.5rem] flex-col justify-center sm:h-[11.5rem]">
            <Resultado />
          </div>
        </div>
      </div>
    </figure>
  );
}
