"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  Check,
  MousePointer2,
  Pause,
  Play,
  UserRound,
} from "lucide-react";
import { foco, m } from "@/components/home/estilos";
import { SESIONES } from "./datos";
import { Chispa, ESCENAS, type Escena } from "./escenas";
import "./avance.css";

// Portada: el camino de 0 a 100. Cada tramo es una clase y se puede tocar para
// ver, como en una pantalla real, qué le pide el alumno a Claude ese día y qué
// obtiene. Avanza sola hasta que alguien elige una clase.

const DURACION = 11;

// Segundos en que ocurre cada paso. Al elegir una clase se va directo al
// resultado: quien la toca ya quiere verla.
const RITMO = {
  completo: { envia: 2.1, burbuja: 2.25, paso: 2.6, resultado: 3.9 },
  directo: { envia: 0, burbuja: 0.05, paso: 0.3, resultado: 1 },
};

function Conversacion({
  escena,
  directo,
}: {
  escena: Escena;
  directo: boolean;
}) {
  const t = directo ? RITMO.directo : RITMO.completo;
  const palabras = escena.pide.split(" ");
  const { adjunto } = escena;
  return (
    <div className="flex min-h-0 flex-col gap-3 border-b border-[#e6e2d6] bg-[#faf9f5] p-3.5 text-[0.8125rem] leading-snug @min-[35rem]:border-b-0 @min-[35rem]:border-r">
      <div className="ml-auto max-w-[92%]">
        {adjunto && (
          <p
            style={m(directo ? t.burbuja : 0.2)}
            className="hm-sube mb-1.5 ml-auto flex w-fit items-center gap-1.5 rounded-lg border border-[#dcd8ca] bg-white px-2 py-1.5 text-xs font-bold"
          >
            <adjunto.Icono className="h-3.5 w-3.5 text-[#15794d]" />
            {adjunto.texto}
          </p>
        )}
        {/* En angosto no hay caja de texto: el pedido se escribe aquí mismo. */}
        <p className="rounded-2xl rounded-br-md bg-[#eae6da] px-3 py-2 font-semibold @min-[35rem]:hidden">
          {palabras.map((p, i) => (
            <span
              key={i}
              style={m(directo ? 0 : 0.3 + i * 0.09)}
              className="hm-palabra"
            >
              {p}{" "}
            </span>
          ))}
        </p>
        <p
          style={m(t.burbuja)}
          className="hm-sube hidden rounded-2xl rounded-br-md bg-[#eae6da] px-3 py-2 font-semibold @min-[35rem]:block"
        >
          {escena.pide}
        </p>
      </div>

      <div className="flex gap-2">
        <span style={m(t.paso)} className="hm-palabra h-5 w-5 shrink-0">
          <span style={m(t.paso)} className="hm-gira block">
            <Chispa className="h-5 w-5" />
          </span>
        </span>
        <div className="min-w-0">
          <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold text-[#6b6758] @min-[35rem]:flex-col">
            {escena.pasos.map((p, i) => (
              <li
                key={p}
                style={m(t.paso + i * (directo ? 0.25 : 0.6))}
                className="hm-sube flex items-center gap-1.5"
              >
                <Check className="h-3 w-3 shrink-0" strokeWidth={3.5} />
                {p}
              </li>
            ))}
          </ul>
          <p
            style={m(t.resultado + 0.4)}
            className="hm-sube mt-2.5 hidden @min-[35rem]:block"
          >
            {escena.responde}
          </p>
        </div>
      </div>

      {/* La caja donde se escribe: al enviar, el texto pasa a la conversación. */}
      <div className="relative mt-auto hidden h-[6.75rem] rounded-2xl border border-[#d8d3c4] bg-white p-3 shadow-sm @min-[35rem]:block">
        <p style={m(t.burbuja)} className="hm-palabra text-[#8b8778]">
          Escribe tu mensaje…
        </p>
        {!directo && (
          <p
            style={m(t.envia)}
            className="av-borra absolute inset-x-3 top-3 bg-white font-semibold"
          >
            {palabras.map((p, i) => (
              <span
                key={i}
                style={m(0.3 + i * (1.2 / palabras.length))}
                className="hm-palabra"
              >
                {p}{" "}
              </span>
            ))}
          </p>
        )}
        <span
          style={m(t.envia - 0.15)}
          className="av-pulsa absolute bottom-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-lg bg-[#c15f3c] text-white"
        >
          <ArrowUp className="h-4 w-4" strokeWidth={2.75} />
        </span>
        {!directo && (
          <MousePointer2
            style={m(t.envia - 1)}
            className="av-cursor absolute -bottom-1.5 right-0 h-6 w-6 fill-[#171717] text-white"
            strokeWidth={1.5}
          />
        )}
      </div>
    </div>
  );
}

function Pantalla({ escena, directo }: { escena: Escena; directo: boolean }) {
  const r = (directo ? RITMO.directo : RITMO.completo).resultado;
  const { archivo, Panel } = escena;
  return (
    <div aria-hidden className="@container text-left">
      <div className="flex h-[36.5rem] flex-col overflow-hidden rounded-2xl bg-white shadow-[0_1.25rem_3rem_-0.75rem_rgb(23_23_23/0.35)] ring-1 ring-[#171717]/15 @min-[26rem]:h-[34rem] @min-[35rem]:h-[27.5rem]">
        <div className="flex h-10 shrink-0 items-center gap-3 border-b border-[#171717]/10 bg-[#eceae4] px-3.5 text-xs font-bold">
          <span className="flex gap-1.5">
            {["#ed6a5e", "#f5bf4f", "#61c554"].map((c) => (
              <span
                key={c}
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: c }}
              />
            ))}
          </span>
          <span className="hidden text-[#6b6758] @min-[35rem]:inline">
            {escena.herramienta}
          </span>
          <span className="ml-auto flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1">
            <UserRound className="h-3.5 w-3.5" strokeWidth={2.5} />
            {escena.quien}
          </span>
        </div>

        <div className="grid min-h-0 flex-1 grid-rows-[auto_minmax(0,1fr)] @min-[35rem]:grid-cols-[14.5rem_minmax(0,1fr)] @min-[35rem]:grid-rows-1">
          <Conversacion escena={escena} directo={directo} />
          <div className="flex min-h-0 min-w-0 flex-col">
            <p className="flex h-9 shrink-0 items-center gap-2 border-b border-[#e7e8ec] px-3.5 text-xs font-bold">
              <archivo.Icono className="h-3.5 w-3.5 text-[#6b7280]" />
              {archivo.texto}
            </p>
            <div className="relative min-h-0 flex-1 p-3.5">
              <Panel r={r} />
              <div
                style={m(r - 0.1)}
                className="av-espera pointer-events-none absolute inset-0 space-y-3 bg-white p-3.5"
              >
                {[60, 100, 92, 40].map((ancho, i) => (
                  <span
                    key={i}
                    className={`block rounded-md bg-[#eeece5] ${i === 1 ? "h-24" : "h-4"}`}
                    style={{ width: `${ancho}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Avance() {
  const [indice, setIndice] = useState(0);
  const [directo, setDirecto] = useState(false);
  const [avanza, setAvanza] = useState(false);
  const [visible, setVisible] = useState(false);
  // Cambia en cada elección para que tocar la misma clase la repita.
  const [vuelta, setVuelta] = useState(0);
  const caja = useRef<HTMLElement>(null);
  const tramos = useRef<(HTMLButtonElement | null)[]>([]);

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

  const corre = avanza && visible;
  useEffect(() => {
    if (!corre) return;
    const id = setTimeout(() => {
      setDirecto(false);
      setIndice((indice + 1) % ESCENAS.length);
    }, DURACION * 1000);
    return () => clearTimeout(id);
  }, [corre, indice, vuelta]);

  const elegir = (i: number) => {
    setAvanza(false);
    setDirecto(true);
    setIndice(i);
    setVuelta((v) => v + 1);
    // En celular la pantalla queda debajo de lo visible: se sube para verla.
    const el = caja.current;
    if (el && el.getBoundingClientRect().bottom > window.innerHeight)
      el.scrollIntoView({ block: "start" });
  };

  const conTeclas = (e: React.KeyboardEvent) => {
    const n = ESCENAS.length;
    const destino = {
      ArrowRight: (indice + 1) % n,
      ArrowLeft: (indice + n - 1) % n,
      Home: 0,
      End: n - 1,
    }[e.key];
    if (destino === undefined) return;
    e.preventDefault();
    elegir(destino);
    tramos.current[destino]?.focus();
  };

  const clase = SESIONES[indice];
  const Icono = avanza ? Pause : Play;

  return (
    <figure ref={caja} className="w-full scroll-mt-20">
      <figcaption className="flex items-center justify-between gap-4">
        <span className="text-lg font-bold">
          Toca una clase y mira lo que vas a hacer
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
      <div className="mt-1 flex items-center gap-3">
        <span
          aria-hidden
          className="hidden text-3xl font-extrabold leading-none sm:block"
        >
          0
        </span>
        <div
          role="tablist"
          aria-label="Las 8 clases del curso"
          onKeyDown={conTeclas}
          className="grid flex-1 grid-cols-8 gap-1 sm:gap-1.5"
        >
          {SESIONES.map((s, i) => (
            <button
              key={s.n}
              ref={(el) => {
                tramos.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tramo-${s.n}`}
              aria-selected={i === indice}
              aria-controls="clase-en-pantalla"
              aria-label={`Clase ${s.n}: ${s.title}`}
              tabIndex={i === indice ? 0 : -1}
              onClick={() => elegir(i)}
              className={`relative h-11 cursor-pointer overflow-hidden rounded-lg border-2 border-[#171717] bg-white text-lg font-extrabold leading-none transition-transform hover:-translate-y-0.5 ${i === indice ? "outline-2 outline-offset-2 outline-[#171717]" : ""} ${foco}`}
            >
              {i <= indice && (
                <span
                  key={i === indice ? `${vuelta}-${corre}` : "lleno"}
                  style={
                    { "--t": `${DURACION}s` } as React.CSSProperties
                  }
                  className={`absolute inset-0 bg-primary-400 ${i === indice && corre ? "av-tiempo" : ""}`}
                />
              )}
              <span className="relative">{s.n}</span>
            </button>
          ))}
        </div>
        <span
          aria-hidden
          className="hidden text-3xl font-extrabold leading-none sm:block"
        >
          100
        </span>
      </div>

      <div
        role="tabpanel"
        id="clase-en-pantalla"
        aria-labelledby={`tramo-${clase.n}`}
        className="mt-5"
      >
        <div className="mb-4 min-h-[6.75rem] sm:min-h-[4.75rem] lg:min-h-[6.25rem] xl:min-h-[3.75rem]">
          <p className="text-xl font-extrabold leading-snug text-balance">
            {clase.title}
          </p>
          <p className="mt-0.5 leading-snug text-[#4a4a4a]">
            Sales con {clase.outcome}.
          </p>
        </div>
        <Pantalla
          key={`${indice}-${vuelta}`}
          escena={ESCENAS[indice]}
          directo={directo}
        />
      </div>
    </figure>
  );
}
