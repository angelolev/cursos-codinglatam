"use client";
import { useEffect, useState, type CSSProperties } from "react";
import { ArrowRight, CalendarDays } from "lucide-react";
import { WhatsAppIcon } from "@/components/claude-brochure/primitives";
import { EVENTO_COTIZAR, type Inicio } from "./area";
import { CALENDAR_URL, CONTACT_EMAIL } from "./constants";
import { boton, contenedor, enlace, foco, h2 } from "./estilos";

// Cotizador: cinco preguntas que cualquiera puede responder sin averiguar
// nada. A la derecha se arma el pedido, y ese mismo texto sale por WhatsApp.

// Los formatos y sus horas son los del brochure corporativo 2027.
const OTRA = "Otra duración";
const FORMATOS = [
  { nombre: "Charla", dura: "2 horas", para: "Para gerencia y jefaturas" },
  {
    nombre: "IA para áreas de negocio",
    dura: "8 horas",
    para: "Para quienes no programan",
    porGrupo: true,
  },
  {
    nombre: "Claude Code para desarrollo",
    dura: "18 horas",
    para: "Para software, sistemas y calidad",
    porGrupo: true,
  },
  { nombre: "Seguimiento", dura: "3 meses", para: "Una sesión al mes" },
  { nombre: OTRA, dura: "", para: "Más corto o más largo" },
  { nombre: "Recomiéndenme", dura: "", para: "Lo vemos según tu equipo" },
];
const DURACIONES = ["Menos de 8 horas", "Más de 8 horas", "Por definir"];
const AREAS = [
  "Ventas",
  "RR. HH.",
  "Administración",
  "Contabilidad",
  "Operaciones",
  "Desarrollo",
  "Varias áreas",
];
const TEMAS = [
  "Claude desde cero",
  "Automatizar tareas",
  "Documentos y reportes",
  "Analizar datos",
  "Crear asistentes",
  "Crear páginas web",
  "Crear aplicaciones",
];
const MODALIDADES = ["Remoto", "Presencial", "Por definir"];
const MAXIMO = 40;
const POR_GRUPO = 20;

function Opciones({
  titulo,
  ayuda,
  opciones,
  elegidas,
  varias = false,
  cambiar,
}: {
  titulo: string;
  ayuda?: string;
  opciones: string[];
  elegidas: string[];
  varias?: boolean;
  cambiar: (v: string) => void;
}) {
  return (
    <fieldset>
      <legend className="text-xl font-bold">
        {titulo}
        {ayuda && <span className="ml-2 text-base font-normal">{ayuda}</span>}
      </legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {opciones.map((o) => (
          <label
            key={o}
            className="flex min-h-11 cursor-pointer items-center rounded-full border-2 border-[#171717] px-4 text-base font-bold transition-colors hover:bg-white/50 has-checked:bg-[#171717] has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-[#171717]"
          >
            <input
              type={varias ? "checkbox" : "radio"}
              name={titulo}
              value={o}
              checked={elegidas.includes(o)}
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

export function ArmaTaller() {
  const [formato, setFormato] = useState("IA para áreas de negocio");
  const [duracion, setDuracion] = useState("Por definir");
  const [area, setArea] = useState("Ventas");
  const [temas, setTemas] = useState<string[]>([]);
  const [otro, setOtro] = useState("");
  const [personas, setPersonas] = useState(12);
  const [modalidad, setModalidad] = useState("Por definir");

  useEffect(() => {
    const alElegir = (e: Event) => {
      const inicio = (e as CustomEvent<Required<Inicio>>).detail;
      setArea(inicio.area);
      setFormato(inicio.formato);
    };
    window.addEventListener(EVENTO_COTIZAR, alElegir);
    return () => window.removeEventListener(EVENTO_COTIZAR, alElegir);
  }, []);

  const cantidad = personas === MAXIMO ? `${MAXIMO} o más` : `${personas}`;
  const { dura, porGrupo } = FORMATOS.find((f) => f.nombre === formato)!;
  const empieza =
    formato === OTRA
      ? duracion === "Por definir"
        ? "Duración por definir"
        : duracion
      : `${formato}${dura && `, ${dura.replace(" ", "\u00a0")}`}${porGrupo && personas > POR_GRUPO ? " por grupo" : ""}`;
  const temasElegidos = [
    ...TEMAS.filter((t) => temas.includes(t)),
    ...(otro.trim() ? [otro.trim()] : []),
  ].join(", ");

  const pedido = [
    ["Formato", empieza],
    ["Equipo", `${cantidad} personas, ${area}`],
    ["Temas", temasElegidos || "Por definir"],
    ["Modalidad", modalidad],
  ];
  const mensaje = `Hola, vengo de la web de Coding Latam. Quiero cotizar una capacitación en IA para mi empresa.\n\n${pedido.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n¿Me envían una propuesta?`;

  return (
    <section id="contacto" className="scroll-mt-16 bg-primary-400">
      <div className={`${contenedor} py-16 lg:py-28`}>
        <h2 className={h2}>Arma la capacitación de tu equipo</h2>
        <p className="mt-4 max-w-[52ch] text-lg">
          Elige lo que ya tengas claro. Con eso te preparamos una propuesta con
          precio.
        </p>

        <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div className="space-y-10">
            <fieldset>
              <legend className="text-xl font-bold">
                ¿Con qué quieren empezar?
              </legend>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {FORMATOS.map((f) => (
                  <label
                    key={f.nombre}
                    className="flex cursor-pointer flex-col justify-center rounded-xl border-2 border-[#171717] px-4 py-3 leading-snug transition-colors hover:bg-white/50 has-checked:bg-[#171717] has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-[#171717]"
                  >
                    <input
                      type="radio"
                      name="formato"
                      value={f.nombre}
                      checked={formato === f.nombre}
                      onChange={() => setFormato(f.nombre)}
                      className="sr-only"
                    />
                    <span className="text-lg font-bold">{f.nombre}</span>
                    <span className="text-base">
                      {f.dura && <strong>{f.dura}. </strong>}
                      {f.para}
                    </span>
                  </label>
                ))}
              </div>
              {formato === OTRA && (
                <div className="mt-5">
                  <Opciones
                    titulo="¿Cuánto tiempo tienen?"
                    opciones={DURACIONES}
                    elegidas={[duracion]}
                    cambiar={setDuracion}
                  />
                </div>
              )}
            </fieldset>
            <Opciones
              titulo="¿De qué área es?"
              opciones={AREAS}
              elegidas={[area]}
              cambiar={setArea}
            />
            <div>
              <Opciones
                titulo="¿Qué quieren aprender?"
                ayuda="Puedes elegir varios"
                opciones={TEMAS}
                elegidas={temas}
                varias
                cambiar={(t) =>
                  setTemas((antes) =>
                    antes.includes(t)
                      ? antes.filter((x) => x !== t)
                      : [...antes, t],
                  )
                }
              />
              <label className="mt-4 block text-base font-bold">
                Otro tema
                <input
                  type="text"
                  value={otro}
                  maxLength={120}
                  onChange={(e) => setOtro(e.target.value)}
                  placeholder="Por ejemplo, responder a clientes"
                  className={`mt-2 block min-h-12 w-full rounded-lg border-2 border-[#171717] bg-white px-4 text-lg font-normal placeholder:text-[#6b6b6b] ${foco}`}
                />
              </label>
            </div>
            <label className="block">
              <span className="flex items-end justify-between gap-4 text-xl font-bold leading-snug">
                ¿Cuántas personas son?
                <span className="text-4xl font-extrabold leading-none tabular-nums">
                  {personas}
                  {personas === MAXIMO && "+"}
                </span>
              </span>
              <input
                type="range"
                min={4}
                max={MAXIMO}
                value={personas}
                aria-valuetext={`${cantidad} personas`}
                onChange={(e) => setPersonas(Number(e.target.value))}
                style={
                  {
                    "--lleno": `${((personas - 4) / (MAXIMO - 4)) * 100}%`,
                  } as CSSProperties
                }
                className="hm-rango mt-1"
              />
            </label>
            <Opciones
              titulo="¿Cómo lo prefieres?"
              opciones={MODALIDADES}
              elegidas={[modalidad]}
              cambiar={setModalidad}
            />
          </div>

          <div className="rounded-3xl bg-white p-6 sm:p-9 lg:sticky lg:top-24">
            <h3 className="text-3xl font-extrabold tracking-tight">
              Tu pedido
            </h3>
            <dl className="mt-5 divide-y divide-[#171717]/15 border-y-2 border-[#171717]">
              {pedido.map(([nombre, valor]) => (
                <div
                  key={nombre}
                  className="grid grid-cols-[6.5rem_1fr] gap-4 py-3.5 text-lg leading-snug"
                >
                  <dt className="text-[#4a4a4a]">{nombre}</dt>
                  <dd className="min-w-0 break-words font-bold">{valor}</dd>
                </div>
              ))}
            </dl>
            <a
              href={`https://wa.me/51964225808?text=${encodeURIComponent(mensaje)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${boton} mt-7 w-full`}
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              Pedir mi propuesta
              <ArrowRight className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <p className="mt-3 text-base text-[#4a4a4a]">
              Se abre WhatsApp con tu pedido escrito. Adaptamos los temas y las
              horas a tu equipo.
            </p>
            <p className="mt-6 text-lg">
              También puedes{" "}
              <a
                href={CALENDAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 ${enlace}`}
              >
                <CalendarDays className="h-5 w-5" />
                agendar una llamada
              </a>{" "}
              o escribir a{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Capacitación en IA para mi equipo")}&body=${encodeURIComponent(mensaje)}`}
                className={enlace}
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
