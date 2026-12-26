"use client";
import { useEffect, useRef, useState } from "react";
import {
  Bug,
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
import { CLASES, Producto } from "./Producto";
import contenido from "./contenido.json";
import { Ficha, type IdHerramienta } from "./herramientas";

// El temario clase a clase, con el mismo ejemplo de la portada (Producto.tsx) y
// lo que se le pide a Claude ese día. En escritorio la ventana queda fija y
// cambia con el scroll; en celular va dentro de cada clase.

const DIAS = contenido.dias.map((d) => d.dia);
const ICONOS: LucideIcon[][] = [
  [Users, Scissors, ListChecks],
  [PanelsTopLeft, Palette, Smartphone],
  [Database, Workflow, Bug],
  [FlaskConical, Wrench, ShieldCheck],
  [Globe, MessageCircle, Presentation],
];

function Ventana({ clase }: { clase: number }) {
  return (
    <div>
      <div key={clase} className="lz-sube mb-4 flex items-start gap-3">
        <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#171717] text-white">
          <MessageCircle className="h-5 w-5" />
        </span>
        <div className="rounded-2xl rounded-tl-sm bg-[#171717] px-4 py-3 text-white">
          <p className="text-sm font-bold text-primary-400">
            Le escribes a Claude
          </p>
          <p className="mt-0.5 flex min-h-[2.75em] items-center text-base font-semibold leading-snug">
            {CLASES[clase].mensaje}
          </p>
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl bg-white shadow-[0_30px_60px_-30px_rgba(53,32,27,0.5)] ring-1 ring-[#171717]/10">
        <Producto clase={clase} />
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

            <p className="text-lg font-bold text-[#4a4a4a]">
              Clase {i + 1}, {x.dia.toLowerCase()}
            </p>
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
            <div className="mt-6">
              <p className="mb-2 text-sm font-bold text-[#4a4a4a]">
                Herramientas
              </p>
              <ul className="flex flex-wrap gap-2">
                {x.herramientas.map((id) => (
                  <li key={id}>
                    <Ficha id={id as IdHerramienta} />
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-5 flex w-full max-w-md items-center gap-3.5 rounded-xl bg-primary-400 px-4 py-3">
              <Flag className="h-6 w-6 shrink-0" />
              <p className="text-lg font-extrabold leading-snug">
                <span className="block text-sm font-bold">Entregable</span>
                {x.corto.resultado}
              </p>
            </div>
            <div aria-hidden className="mt-7 lg:hidden">
              <AlVer>
                <Ventana clase={i} />
              </AlVer>
            </div>
          </li>
        ))}
      </ol>

      <div className="hidden lg:block" aria-hidden>
        <div className="sticky top-[max(5.5rem,calc(50vh-15.5rem))]">
          <div className="mb-5 grid grid-cols-5 gap-1.5">
            {DIAS.map((nombre, i) => (
              <span
                key={nombre}
                className={`h-2 origin-left rounded-full transition-colors duration-500 ${i <= dia ? "bg-primary-400" : "bg-[#171717]/10"}`}
              />
            ))}
          </div>
          <Ventana clase={dia} />
        </div>
      </div>
    </div>
  );
}
