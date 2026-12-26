"use client";
import { useState, type CSSProperties } from "react";
import { ArrowRight, CalendarDays } from "lucide-react";
import { WhatsAppIcon } from "@/components/claude-brochure/primitives";
import { CALENDAR_URL, CONTACT_EMAIL } from "./constants";
import { boton, contenedor, enlace, foco, h2 } from "./estilos";

// Contacto: en vez de un formulario, el visitante describe a su equipo y
// recibe tres cosas: cuántas horas se le van hoy, qué formato le conviene y
// un mensaje de WhatsApp ya escrito. Las cuentas usan solo sus datos.

const AREAS = [
  { nombre: "Ventas", en: "del área de Ventas" },
  { nombre: "RR. HH.", en: "del área de RR. HH." },
  { nombre: "Administración", en: "del área de Administración" },
  { nombre: "Contabilidad", en: "del área de Contabilidad" },
  { nombre: "Operaciones", en: "del área de Operaciones" },
  { nombre: "Desarrollo", en: "del equipo de Desarrollo" },
  { nombre: "Varias áreas", en: "de varias áreas" },
];
const MODALIDADES = ["Remoto", "Presencial", "Por definir"];
const SEMANAS = 4;
const JORNADA = 8;

function Opciones({
  titulo,
  opciones,
  valor,
  cambiar,
}: {
  titulo: string;
  opciones: string[];
  valor: string;
  cambiar: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="text-lg font-bold">{titulo}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {opciones.map((o) => (
          <label
            key={o}
            className="flex min-h-11 cursor-pointer items-center rounded-full border-2 border-[#171717] px-4 text-base font-bold transition-colors hover:bg-white/50 has-checked:bg-[#171717] has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-[#171717]"
          >
            <input
              type="radio"
              name={titulo}
              value={o}
              checked={valor === o}
              onChange={() => cambiar(o)}
              className="sr-only"
            />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Rango({
  titulo,
  valor,
  min,
  max,
  cambiar,
}: {
  titulo: string;
  valor: number;
  min: number;
  max: number;
  cambiar: (v: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex items-end justify-between gap-4 text-lg font-bold leading-snug">
        {titulo}
        <span className="text-4xl font-extrabold leading-none tabular-nums">
          {valor}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={valor}
        onChange={(e) => cambiar(Number(e.target.value))}
        style={
          {
            "--lleno": `${((valor - min) / (max - min)) * 100}%`,
          } as CSSProperties
        }
        className="hm-rango mt-1"
      />
    </label>
  );
}

export function ArmaTaller() {
  const [area, setArea] = useState("Ventas");
  const [personas, setPersonas] = useState(12);
  const [horas, setHoras] = useState(5);
  const [modalidad, setModalidad] = useState("Remoto");

  const horasAlMes = personas * horas * SEMANAS;
  const jornadas = Math.round(horasAlMes / JORNADA);
  const grupos = Math.ceil(personas / 20);
  const programa =
    area === "Desarrollo"
      ? "Claude Code para desarrollo, 18 horas"
      : "IA para áreas de negocio, 8 horas";
  const en = AREAS.find((a) => a.nombre === area)?.en;
  const mensaje = `Hola, vengo de la web de Coding Latam. Quiero una capacitación en IA para ${personas} personas ${en}${modalidad === "Por definir" ? "" : `, en modalidad ${modalidad === "Remoto" ? "remota" : "presencial"}`}. Hoy cada una dedica unas ${horas} ${horas === 1 ? "hora" : "horas"} a la semana a tareas repetitivas. ¿Conversamos?`;

  return (
    <section id="contacto" className="scroll-mt-16 bg-primary-400">
      <div className={`${contenedor} py-16 lg:py-28`}>
        <h2 className={h2}>Arma la capacitación de tu equipo</h2>
        <p className="mt-4 max-w-[52ch] text-lg">
          Mueve los controles. Te mostramos cuánto tiempo se va hoy en tareas
          repetitivas y te dejamos el mensaje escrito.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-9">
            <Opciones
              titulo="¿De qué área es?"
              opciones={AREAS.map((a) => a.nombre)}
              valor={area}
              cambiar={setArea}
            />
            <Rango
              titulo="¿Cuántas personas son?"
              valor={personas}
              min={4}
              max={40}
              cambiar={setPersonas}
            />
            <Rango
              titulo="¿Cuántas horas a la semana dedica cada una a tareas repetitivas?"
              valor={horas}
              min={1}
              max={10}
              cambiar={setHoras}
            />
            <Opciones
              titulo="¿Cómo lo prefieres?"
              opciones={MODALIDADES}
              valor={modalidad}
              cambiar={setModalidad}
            />
          </div>

          <div>
            <p className="text-xl font-bold leading-snug">
              <strong className="mb-2 block text-7xl font-extrabold leading-none tracking-tight tabular-nums sm:text-8xl">
                {horasAlMes}
              </strong>
              horas al mes en tareas repetitivas. Son {jornadas} jornadas de{" "}
              {JORNADA} horas:
            </p>
            <div
              aria-hidden
              className="mt-5 flex min-h-[7.5rem] flex-wrap content-start gap-1"
            >
              {Array.from({ length: jornadas }, (_, i) => (
                <span
                  key={i}
                  className="h-3.5 w-3.5 rounded-[3px] bg-[#171717] transition-opacity duration-300 starting:opacity-0"
                />
              ))}
            </div>
            <p className="mt-5 text-lg">
              Si el taller le devuelve una hora a la semana a cada persona, son{" "}
              <strong>{personas * SEMANAS} horas al mes</strong> de vuelta.
            </p>
            <p className="mt-5 border-t-2 border-[#171717] pt-5 text-lg">
              Te sugerimos{" "}
              <strong className="block text-2xl font-extrabold leading-tight">
                {programa}
                {grupos > 1 ? `, en ${grupos} grupos` : ""}
              </strong>
            </p>
            <p className="sr-only" role="status">
              {horasAlMes} horas al mes. Sugerencia: {programa}.
            </p>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <blockquote className="relative rounded-2xl rounded-bl-none bg-white p-6 text-lg leading-relaxed sm:p-7 sm:text-xl">
            {mensaje}
          </blockquote>
          <div className="flex flex-col items-start gap-5">
            <a
              href={`https://wa.me/51964225808?text=${encodeURIComponent(mensaje)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${boton} w-full sm:w-auto`}
            >
              <WhatsAppIcon className="h-5 w-5" />
              Enviar por WhatsApp
              <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <p className="text-lg">
              O{" "}
              <a
                href={CALENDAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 ${enlace} decoration-[#171717] decoration-2`}
              >
                <CalendarDays className="h-5 w-5" />
                agenda una llamada
              </a>{" "}
              de 30 minutos, sin compromiso.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Capacitación en IA para mi equipo")}&body=${encodeURIComponent(mensaje)}`}
              className={`text-lg font-bold ${foco}`}
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
