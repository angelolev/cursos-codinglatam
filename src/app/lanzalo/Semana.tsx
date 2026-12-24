"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  Bug,
  Check,
  Database,
  Flag,
  FlaskConical,
  Globe,
  ListChecks,
  MessageCircle,
  Palette,
  PanelsTopLeft,
  Presentation,
  Scissors,
  ShieldCheck,
  Smartphone,
  Users,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { AlVer } from "./AlVer";
import contenido from "./contenido.json";

// El temario contado con un ejemplo: el mismo producto (un taller mecánico que
// avisa el estado de cada auto) visto al final de cada día. En escritorio la
// ventana queda fija y cambia con el scroll; en celular va dentro de cada día.

const DIAS = contenido.dias.map((d) => d.dia);
const ICONOS: LucideIcon[][] = [
  [Users, Scissors, ListChecks],
  [PanelsTopLeft, Palette, Smartphone],
  [Database, Workflow, Bug],
  [FlaskConical, Wrench, ShieldCheck],
  [Globe, MessageCircle, Presentation],
];

const d = (retraso: number) => ({ "--d": `${retraso}s` }) as CSSProperties;

function Lunes() {
  return (
    <div className="space-y-5">
      <p className="lz-sube text-xl font-bold leading-snug sm:text-2xl">
        “Mis clientes llaman todo el día para saber si su auto está listo.”
      </p>
      <dl className="space-y-3 text-sm sm:text-base">
        <div className="lz-sube" style={d(0.35)}>
          <dt className="font-bold">Qué hará</dt>
          <dd className="text-[#4a4a4a]">
            El cliente escribe su placa y ve en qué va su auto.
          </dd>
        </div>
        <div className="lz-sube opacity-60" style={d(0.6)}>
          <dt className="font-bold">Qué queda para después</dt>
          <dd className="text-[#4a4a4a]">Pagos, repuestos y citas.</dd>
        </div>
      </dl>
    </div>
  );
}

function Martes() {
  return (
    <div className="space-y-4">
      <p className="lz-aparece text-xl font-bold sm:text-2xl">
        ¿Ya está mi auto?
      </p>
      <div
        style={d(0.25)}
        className="lz-aparece rounded-lg border-2 border-dashed border-[#171717]/30 px-4 py-3 text-[#6b6b6b]"
      >
        Escribe tu placa
      </div>
      <div
        style={d(0.5)}
        className="lz-aparece rounded-lg border-2 border-dashed border-[#171717]/30 px-4 py-3 text-center font-bold text-[#6b6b6b]"
      >
        Consultar
      </div>
      <div className="space-y-2 pt-2" aria-hidden>
        <div
          style={d(0.75)}
          className="lz-llena h-3 w-3/4 rounded-full bg-[#171717]/10"
        />
        <div
          style={d(0.9)}
          className="lz-llena h-3 w-1/2 rounded-full bg-[#171717]/10"
        />
      </div>
    </div>
  );
}

function Miercoles() {
  const autos = [
    { placa: "ABC-123", estado: "En reparación" },
    { placa: "XYZ-987", estado: "Listo" },
    { placa: "TAC-456", estado: "Recibido" },
  ];
  return (
    <div>
      <p className="text-xl font-bold sm:text-2xl">Autos en el taller</p>
      <ul className="mt-3 divide-y divide-[#171717]/10">
        {autos.map((a, i) => (
          <li
            key={a.placa}
            style={d(0.15 + i * 0.2)}
            className="lz-entra flex items-center justify-between gap-3 py-3"
          >
            <span className="font-bold tabular-nums">{a.placa}</span>
            <span
              className={`rounded-full px-3 py-1 text-sm font-semibold ${a.estado === "Listo" ? "bg-primary-400" : "bg-[#171717]/[0.07]"}`}
            >
              {a.estado}
            </span>
          </li>
        ))}
      </ul>
      <p
        style={d(0.95)}
        className="lz-aparece mt-3 flex origin-left items-center gap-2 text-sm text-[#4a4a4a]"
      >
        <Check className="h-4 w-4" /> Cambios guardados
      </p>
    </div>
  );
}

function Jueves() {
  return (
    <div className="space-y-4">
      <p className="lz-sube w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-[#171717]/[0.07] px-4 py-3">
        Escribí mi placa en minúsculas y me dice que no existe.
      </p>
      <p
        style={d(0.6)}
        className="lz-sube ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-[#171717] px-4 py-3 text-white"
      >
        Gracias, lo arreglo ahora.
      </p>
      <p
        style={d(1.2)}
        className="lz-aparece flex items-start gap-2 rounded-lg bg-primary-400 px-4 py-3 font-semibold"
      >
        <Check className="mt-0.5 h-5 w-5 shrink-0" />
        Corregido y publicado de nuevo
      </p>
    </div>
  );
}

function Viernes() {
  return (
    <div>
      <p className="text-sm text-[#4a4a4a]">
        Placa <span className="font-bold text-[#171717]">ABC-123</span>
      </p>
      <p className="lz-sube mt-1 text-2xl font-extrabold leading-tight sm:text-3xl">
        Tu auto está listo para recoger
      </p>
      <ol className="mt-5 grid grid-cols-3 gap-2 text-sm font-semibold">
        {["Recibido", "Reparación", "Listo"].map((e, i) => (
          <li key={e}>
            <span
              style={d(0.3 + i * 0.25)}
              className="lz-llena mb-2 block h-2 rounded-full bg-primary-400"
            />
            {e}
          </li>
        ))}
      </ol>
      <p
        style={d(1.05)}
        className="lz-aparece mt-6 flex items-center justify-center gap-2 rounded-lg bg-[#171717] px-4 py-3 font-bold text-white"
      >
        <MessageCircle className="h-5 w-5" /> Escribir al taller
      </p>
    </div>
  );
}

const PANTALLAS = [Lunes, Martes, Miercoles, Jueves, Viernes];

function Ventana({ dia }: { dia: number }) {
  const Pantalla = PANTALLAS[dia];
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-[0_30px_60px_-40px_rgba(23,23,23,0.55)]">
      <div className="flex items-center gap-1.5 border-b border-[#171717]/10 px-5 py-3.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-2.5 w-2.5 rounded-full bg-[#171717]/15" />
        ))}
        <span
          className={`ml-auto rounded-full px-3 py-1 text-sm font-bold transition-colors duration-500 ${dia === 4 ? "bg-primary-400" : "bg-[#171717]/[0.07]"}`}
        >
          {["Plan", "Boceto", "Con datos", "En prueba", "Publicado"][dia]}
        </span>
      </div>
      <div className="flex min-h-[19rem] flex-col justify-center p-6 sm:p-9 lg:min-h-[23rem]">
        <Pantalla key={dia} />
      </div>
    </div>
  );
}

export function Semana() {
  const [dia, setDia] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  // El día activo es el que cruza el centro de la pantalla.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (e.isIntersecting)
            setDia(items.current.indexOf(e.target as HTMLLIElement));
        }),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    items.current.forEach((li) => li && io.observe(li));
    return () => io.disconnect();
  }, []);

  return (
    <div className="mt-10 grid grid-cols-1 gap-x-16 lg:mt-14 lg:grid-cols-2 xl:gap-x-24">
      <ol>
        {contenido.dias.map((x, i) => (
          <li
            key={x.dia}
            ref={(el) => {
              items.current[i] = el;
            }}
            className="relative pb-14 pl-10 last:pb-0 sm:pl-14 lg:flex lg:min-h-[min(62vh,31rem)] lg:flex-col lg:justify-center lg:pb-0"
          >
            {/* Línea de la semana: se pinta conforme avanzan los días */}
            <span
              aria-hidden
              className={`absolute bottom-0 left-[0.6875rem] top-0 w-1 bg-[#171717]/10 ${i === 0 ? "max-lg:top-3 lg:top-1/2" : ""} ${i === 4 ? "max-lg:bottom-auto max-lg:h-3 lg:bottom-1/2" : ""}`}
            >
              <span
                className={`block h-full w-full origin-top bg-[#171717] transition-transform duration-700 ease-out ${i <= dia ? "scale-y-100" : "scale-y-0"}`}
              />
            </span>
            <span
              aria-hidden
              className={`absolute left-0 top-1 h-[1.625rem] w-[1.625rem] rounded-full border-4 transition-colors duration-500 lg:top-1/2 lg:-translate-y-1/2 ${i <= dia ? "border-[#171717] bg-primary-400" : "border-[#d9d5cc] bg-[#f6f1e7]"}`}
            />

            <p className="text-lg font-bold text-[#4a4a4a]">{x.dia}</p>
            <h3 className="mt-1 text-2xl font-extrabold leading-tight tracking-tight text-balance sm:text-3xl lg:text-4xl">
              {x.titulo}
            </h3>
            <ul className="mt-5 grid max-w-md grid-cols-3 gap-3">
              {x.corto.claves.map((clave, j) => {
                const Icono = ICONOS[i][j];
                return (
                  <li
                    key={clave}
                    className="text-sm font-semibold sm:text-base"
                  >
                    <span className="mb-2.5 flex h-12 w-12 items-center justify-center rounded-xl bg-white">
                      <Icono className="h-6 w-6" strokeWidth={2} />
                    </span>
                    <span className="block leading-snug">{clave}</span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 flex w-fit items-start gap-2.5 rounded-lg bg-primary-400 px-4 py-2.5 font-bold leading-snug">
              <Flag className="mt-0.5 h-5 w-5 shrink-0" />
              {x.corto.resultado}
            </p>
            <div aria-hidden className="mt-7 lg:hidden">
              <AlVer>
                <Ventana dia={i} />
              </AlVer>
            </div>
          </li>
        ))}
      </ol>

      <div className="hidden lg:block" aria-hidden>
        <div className="sticky top-[max(6rem,calc(50vh-15.5rem))]">
          <div className="mb-4 grid grid-cols-5 gap-1.5">
            {DIAS.map((nombre, i) => (
              <span
                key={nombre}
                className={`h-2 origin-left rounded-full transition-colors duration-500 ${i <= dia ? "bg-primary-400" : "bg-[#171717]/10"}`}
              />
            ))}
          </div>
          <Ventana dia={dia} />
        </div>
      </div>
    </div>
  );
}
