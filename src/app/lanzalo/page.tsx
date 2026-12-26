import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock,
  Database,
  Download,
  KeyRound,
  Laptop,
  Layers,
  Lightbulb,
  Link2,
  MessageCircle,
  Plus,
  Receipt,
  Rocket,
  Store,
  TrendingUp,
  Video,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import angeloImage from "@/assets/angelo-devfest.jpg";
import anthropicWordmark from "@/assets/anthropic-wordmark.png";
import { WhatsAppIcon } from "@/components/claude-brochure/primitives";
import { AlVer } from "./AlVer";
import { ClaseAClase } from "./ClaseAClase";
import { Semana } from "./Semana";
import contenido from "./contenido.json";
import { Calendario, Cupos, ParaQuien, Reloj, Terminado } from "./dibujos";
import { HERRAMIENTAS, Logo, type IdHerramienta } from "./herramientas";
import "./lanzalo.css";
import {
  BROCHURE_URL,
  CHECKOUT_URL,
  CUPOS,
  DIAS_DEL_MES,
  EXTRAS,
  FECHAS,
  FRANJA,
  HORARIO,
  HORARIO_OTROS_PAISES,
  NOMBRE,
  POR_CONFIRMAR,
  PRECIO,
  PRECIO_NOTA,
  PRECIO_REGULAR,
  SE_COORDINA,
  WHATSAPP_VISIBLE,
  mayuscula,
  soles,
  waLink,
} from "./config";

// Landing de "Lánzalo": de una idea a un producto publicado en 5 días.
// A diferencia de /claude, es una página clara: papel, tinta y el dorado de
// la marca solo como relleno. Se apoya en dibujos (./dibujos.tsx) y textos
// cortos; la explicación completa va en el brochure. Ambos leen
// ./contenido.json (los campos "corto" son los de esta página) y los datos de
// cada edición en ./config.ts.

const CONSULTA_URL = waLink(
  `Hola, tengo una consulta sobre ${NOMBRE} (de idea a producto en 5 días).`,
);
const CUPO_URL =
  CHECKOUT_URL ??
  waLink(
    `Hola, quiero un cupo en ${NOMBRE} (de idea a producto en 5 días). Mi idea es: `,
  );

const ICONOS_CABE: LucideIcon[] = [Workflow, Database, Link2, MessageCircle];
const ICONOS_NO_CABE: LucideIcon[] = [Store, Layers, Receipt, TrendingUp];
const ICONOS_NECESITAS: LucideIcon[] = [Lightbulb, Laptop, Clock];
// Mismo orden que `cuentas` en contenido.json.
const CUENTAS: IdHerramienta[] = ["claude", "netlify", "supabase", "github"];
const ICONOS_INCLUYE: LucideIcon[] = [Video, Lightbulb, Rocket, KeyRound];
// Logos de Claude y Anthropic y mención al Claude Partner Network en la
// certificación. Anthropic pide aprobarlos antes: con `false` queda solo texto.
const CON_MARCAS: boolean = false;
// Cifras de Angelo y Coding Latam. Deben coincidir con las de las otras páginas.
const CIFRAS = [
  { valor: "+1,500", texto: "personas formadas en IA" },
  { valor: "+25", texto: "capacitaciones de IA dictadas" },
  {
    valor: "+20",
    texto: "empresas con graduados, como Crehana, Culqi y Softtek",
  },
];

// Publicaciones de LinkedIn de alumnos de "Claude Code desde cero" (2026), las
// mismas de /claude. Citas textuales; la de José se tradujo del inglés.
const OPINIONES = [
  {
    texto:
      "Este curso me dio las bases para usar Claude Code de forma profesional, desde la automatización de tareas hasta el desarrollo de proyectos completos.",
    nombre: "Sebastián Berrios Gómez",
    cargo: "Fullstack Developer",
    publicacion: "7447303531075764224",
  },
  {
    texto:
      "Gracias a Coding Latam por todos los aportes, conocimientos y experiencias compartidas que impulsan mi crecimiento profesional y tecnológico.",
    nombre: "Roberto Gutiérrez Camarena",
    cargo: "Director de EdTechLatam",
    publicacion: "7465867780463001600",
  },
  {
    texto:
      "Claude Code es más que una tecnología nueva; representa una nueva forma de trabajar, aprender y adaptarse con mayor velocidad. […] Agradecido con Coding Latam por la enseñanza, la guía y el espacio para seguir aprendiendo durante este proceso.",
    nombre: "José Leonardo Machado Tabraj",
    cargo: "AI & Automation Product Owner (traducido del inglés)",
    publicacion: "7446270449925124096",
  },
];

// 83rem = los 80rem del navbar más el margen lateral (1.5rem por lado): el
// contenido queda alineado con el logo y nunca toca el borde de la pantalla.
const contenedor = "mx-auto w-full max-w-[83rem] px-4 sm:px-6";
const h2 =
  "text-3xl font-extrabold leading-[1.1] tracking-tight text-balance sm:text-4xl lg:text-5xl";
const foco =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717]";

function BotonCupo({ className = "" }: { className?: string }) {
  return (
    <a
      href={CUPO_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center justify-center gap-2 rounded-lg bg-[#171717] px-7 py-4 text-lg font-bold text-white transition hover:bg-[#3d3d3d] active:scale-[0.98] ${foco} ${className}`}
    >
      Quiero mi cupo
      <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
    </a>
  );
}

function BotonBrochure({ className = "" }: { className?: string }) {
  return (
    <a
      href={BROCHURE_URL}
      download={`${NOMBRE} - Brochure.pdf`}
      className={`inline-flex items-center justify-center gap-2 rounded-lg border-2 border-[#171717] px-6 py-3.5 text-lg font-bold transition-colors hover:bg-[#171717] hover:text-white ${foco} ${className}`}
    >
      <Download className="h-5 w-5" />
      Descargar brochure
    </a>
  );
}

function Precio({ className = "" }: { className?: string }) {
  return (
    <p className={`font-extrabold leading-none tracking-tight ${className}`}>
      {PRECIO_REGULAR && (
        <span className="mr-3 text-[0.4em] font-bold line-through opacity-60">
          {soles(PRECIO_REGULAR)}
        </span>
      )}
      {soles(PRECIO)}
    </p>
  );
}

function Pregunta({
  pregunta,
  children,
}: {
  pregunta: string;
  children: React.ReactNode;
}) {
  return (
    <details className="lz-pregunta group border-b border-[#171717]/15 py-5 [&_summary::-webkit-details-marker]:hidden">
      <summary
        className={`flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold ${foco}`}
      >
        {pregunta}
        <Plus className="h-5 w-5 shrink-0 transition-transform duration-200 group-open:rotate-45" />
      </summary>
      <div className="mt-3 max-w-[65ch] text-base leading-relaxed text-[#4a4a4a]">
        {children}
      </div>
    </details>
  );
}

/** Un dato de la edición con su dibujo. En pantalla manda el dibujo. */
function Dato({
  nombre,
  dibujo,
  children,
}: {
  nombre: string;
  dibujo: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <dt className="sr-only">{nombre}</dt>
      <dd className="flex flex-col items-center text-center">
        {dibujo}
        <p className="mt-3.5 text-balance text-base font-bold">{children}</p>
      </dd>
    </div>
  );
}

function Alcance({
  titulo,
  textos,
  iconos,
  tachado = false,
  className,
}: {
  titulo: string;
  textos: string[];
  iconos: LucideIcon[];
  tachado?: boolean;
  className: string;
}) {
  return (
    <div className={`rounded-3xl p-7 text-center sm:p-10 ${className}`}>
      <h3 className="text-2xl font-extrabold">{titulo}</h3>
      <AlVer>
        <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-9">
          {textos.map((t, i) => {
            const Icono = iconos[i];
            return (
              <li key={t}>
                <span className="relative mx-auto block h-11 w-11">
                  <Icono
                    className={`h-11 w-11 ${tachado ? "opacity-45" : ""}`}
                    strokeWidth={1.75}
                  />
                  {tachado && (
                    <svg
                      aria-hidden
                      viewBox="0 0 44 44"
                      className="absolute inset-0"
                    >
                      <path
                        className="lz-trazo"
                        style={
                          {
                            "--d": `${0.2 + i * 0.15}s`,
                            "--t": "0.4s",
                          } as React.CSSProperties
                        }
                        pathLength={1}
                        d="M2 42L42 2"
                        stroke="#171717"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                </span>
                <p className="mt-4 text-balance text-lg font-bold leading-snug">
                  {t}
                </p>
              </li>
            );
          })}
        </ul>
      </AlVer>
    </div>
  );
}

export default function LanzaloPage() {
  return (
    <>
      <main className="w-full flex-grow bg-[#f6f1e7] pb-24 pt-16 text-[#171717] selection:bg-primary-400 selection:text-[#171717] lg:pb-0">
        {/* Portada */}
        <section
          className={`${contenedor} grid grid-cols-1 items-center gap-12 pb-16 pt-12 lg:grid-cols-[1fr_1.08fr] lg:gap-14 lg:pb-24 lg:pt-20`}
        >
          <div className="min-w-0">
            <p className="text-lg font-bold">
              {NOMBRE}, programa en vivo con Claude
            </p>
            <h1 className="isolate mt-4 text-[2.6rem] font-extrabold leading-[1.1] tracking-tight text-balance sm:text-6xl xl:text-7xl xl:leading-[1.1]">
              Lleva tu idea a un producto en{" "}
              <span className="relative -z-10 inline-block whitespace-nowrap rounded-md bg-primary-400 px-2 pb-[0.06em] leading-none">
                5 días
              </span>
            </h1>
            <p className="mt-6 max-w-[42ch] text-pretty text-xl leading-relaxed text-[#4a4a4a]">
              Tú traes la idea. La construyes con Claude, 2 horas al día, sin
              saber programar.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <BotonCupo />
              <BotonBrochure />
            </div>
            <p className="mt-6 text-base text-[#4a4a4a]">
              <strong className="text-[#171717]">{soles(PRECIO)}</strong> por
              persona. Claude Pro se paga aparte (US$ 20 al mes).
            </p>
            <ul
              aria-label="Herramientas del programa"
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-base font-bold"
            >
              {CUENTAS.map((id) => (
                <li key={id} className="flex items-center gap-2">
                  <Logo id={id} className="h-6 w-6" />
                  {HERRAMIENTAS[id].nombre}
                </li>
              ))}
            </ul>
          </div>

          <div className="mx-auto w-full min-w-0 max-w-xl lg:max-w-none">
            <ClaseAClase />
          </div>
        </section>

        {/* Datos de la edición */}
        <section
          aria-label="Fechas, horario, cupos y precio"
          className="border-y border-[#171717]/15"
        >
          <dl
            className={`${contenedor} grid grid-cols-2 gap-x-5 gap-y-9 py-10 sm:gap-x-10 lg:grid-cols-4`}
          >
            <Dato nombre="Días" dibujo={<Calendario dias={DIAS_DEL_MES} />}>
              {FECHAS ? mayuscula(FECHAS) : `Fechas: ${POR_CONFIRMAR}`}
            </Dato>
            <Dato nombre="Hora" dibujo={<Reloj franja={FRANJA} />}>
              {HORARIO ?? `Hora: ${POR_CONFIRMAR}`}
            </Dato>
            <Dato
              nombre="Cupos"
              dibujo={CUPOS ? <Cupos total={CUPOS} /> : null}
            >
              {CUPOS ? `${CUPOS} cupos` : `Cupos: ${POR_CONFIRMAR}`}
            </Dato>
            <Dato
              nombre="Precio"
              dibujo={
                <span className="flex h-14 items-end text-[2.5rem] sm:text-5xl font-extrabold leading-none tracking-tight">
                  {soles(PRECIO)}
                </span>
              }
            >
              Por persona, la semana completa
            </Dato>
          </dl>
        </section>

        {/* Temario */}
        <section
          id="temario"
          className={`${contenedor} scroll-mt-20 py-20 lg:py-28`}
        >
          <h2 className={h2}>Qué haces en cada clase</h2>
          <p className="mt-4 max-w-[60ch] text-lg text-[#4a4a4a]">
            El mismo ejemplo de arriba: Carmen vende tortas y quiere dejar de
            perder pedidos. Tú lo haces con tu propia idea.
          </p>
          <Semana />
        </section>

        {/* Alcance */}
        <section className="bg-white">
          <div className={`${contenedor} py-20 lg:py-28`}>
            <h2 className={`${h2} text-center`}>
              Tu negocio, con su herramienta lista
            </h2>
            <p className="mx-auto mt-4 max-w-[60ch] text-balance text-center text-lg text-[#4a4a4a]">
              En una semana, un negocio pequeño puede salir con su herramienta
              terminada, publicada y lista para usarla con sus clientes.
            </p>
            <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
              {contenido.ideas.map((i, n) => (
                <li key={i.negocio} className="text-center">
                  <Terminado indice={n} />
                  <p className="mt-4 text-sm text-[#4a4a4a] sm:text-base">
                    {i.negocio}
                  </p>
                  <p className="mt-0.5 text-lg font-extrabold leading-snug text-balance sm:text-xl">
                    {i.corto}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-20 grid grid-cols-1 gap-5 lg:mt-28 lg:grid-cols-2">
              <Alcance
                titulo="Entra en la semana"
                textos={contenido.cabeCorto}
                iconos={ICONOS_CABE}
                className="bg-primary-400"
              />
              <Alcance
                titulo="No entra"
                textos={contenido.noCabeCorto}
                iconos={ICONOS_NO_CABE}
                tachado
                className="bg-[#f6f1e7]"
              />
            </div>
          </div>
        </section>

        {/* Para quién */}
        <section className={`${contenedor} py-20 lg:py-28`}>
          <h2 className={`${h2} text-center`}>Es para ti si…</h2>
          <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
            {contenido.paraQuien.map((p, i) => (
              <div
                key={p.titulo}
                className="flex flex-col items-center text-center"
              >
                <ParaQuien indice={i} />
                <h3 className="mt-6 text-xl font-extrabold leading-snug text-balance lg:text-2xl">
                  {p.titulo}
                </h3>
                <p className="mt-2 max-w-[34ch] text-balance text-lg text-[#4a4a4a]">
                  {p.corto}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Qué necesitas y cuánto cuesta */}
        <section
          id="costos"
          className="scroll-mt-20 border-t border-[#171717]/15"
        >
          <div className={`${contenedor} py-20 lg:py-28`}>
            <h2 className={h2}>Qué necesitas</h2>
            <ul className="mt-10 grid grid-cols-1 gap-x-10 gap-y-5 md:grid-cols-3">
              {contenido.necesitasCorto.map((n, i) => {
                const Icono = ICONOS_NECESITAS[i];
                return (
                  <li key={n} className="flex items-center gap-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white">
                      <Icono className="h-7 w-7" />
                    </span>
                    <span className="text-lg font-bold leading-snug">{n}</span>
                  </li>
                );
              })}
            </ul>

            <h3 className="mt-16 text-2xl font-extrabold sm:text-3xl">
              Tus herramientas: solo una es de pago
            </h3>
            <ul className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-[1.7fr_1fr_1fr_1fr]">
              {contenido.cuentas.map((c, i) => {
                const pago = i === 0;
                return (
                  <li
                    key={c.nombre}
                    className={`rounded-2xl p-6 ${pago ? "bg-[#171717] text-center text-white sm:col-span-3 lg:col-span-1" : "bg-white sm:text-center max-sm:grid max-sm:grid-cols-[auto_1fr_auto] max-sm:items-center max-sm:gap-x-4 max-sm:p-5"}`}
                  >
                    <Logo
                      id={CUENTAS[i]}
                      className={`h-9 w-9 ${pago ? "mx-auto" : "sm:mx-auto"}`}
                    />
                    <div className={pago ? "mt-5" : "sm:mt-5"}>
                      <p className="text-lg font-bold">{c.nombre}</p>
                      <p
                        className={`text-base ${pago ? "text-white/75" : "text-[#4a4a4a]"}`}
                      >
                        {c.corto}
                      </p>
                    </div>
                    <p
                      className={`flex flex-wrap items-baseline gap-x-2 font-extrabold tracking-tight ${pago ? "mt-6 justify-center text-4xl" : "text-2xl max-sm:flex-col max-sm:items-end sm:mt-6 sm:justify-center sm:text-3xl"}`}
                    >
                      {pago ? "US$ 20" : c.costo}
                      <span
                        className={`font-semibold tracking-normal ${pago ? "text-base text-white/75" : "text-sm text-[#4a4a4a] sm:text-base"}`}
                      >
                        {pago ? "al mes, obligatorio" : "plan gratuito"}
                      </span>
                    </p>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 max-w-3xl">
              <Pregunta pregunta="Límites y letra chica de cada plan">
                <ul className="space-y-2">
                  {contenido.cuentas.map((c) => (
                    <li key={c.nombre}>
                      <strong className="text-[#171717]">{c.nombre}.</strong>{" "}
                      {c.uso}
                    </li>
                  ))}
                </ul>
                <p className="mt-3">{contenido.cuentasNota}</p>
              </Pregunta>
            </div>
          </div>
        </section>

        {/* Instructor: mismo diseño que la certificación de la página principal. */}
        <section
          id="instructor"
          className="scroll-mt-16 bg-[#171717] text-white"
        >
          <div className={`${contenedor} py-20 lg:py-28`}>
            <h2 className="max-w-[17ch] text-4xl font-extrabold leading-[1.08] tracking-tight text-balance sm:text-6xl xl:text-7xl">
              Aprende con un instructor{" "}
              <span className="text-primary-400">
                certificado por Anthropic
              </span>
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-[22rem_1fr] lg:gap-16 xl:grid-cols-[26rem_1fr]">
              <Image
                src={angeloImage}
                alt="Angelo Leva dando una charla"
                placeholder="blur"
                sizes="(min-width: 1280px) 416px, (min-width: 1024px) 352px, 100vw"
                className="aspect-[4/5] w-full max-w-md rounded-2xl object-cover object-[50%_20%] lg:max-w-none"
              />
              <div className="flex flex-col justify-between gap-10">
                <div className="max-w-[62ch] text-pretty">
                  <h3 className="text-3xl font-extrabold">Angelo Leva</h3>
                  <p className="mt-1 text-lg text-white/70">
                    Claude Certified Associate · Fundador de Coding Latam
                  </p>
                  <p className="mt-6 text-xl font-semibold leading-relaxed">
                    Ayudo a personas, equipos y empresas a usar la IA de verdad:
                    con práctica, no con teoría, para que Claude se convierta en
                    horas ahorradas y no en un experimento más.
                  </p>
                  <p className="mt-4 text-lg leading-relaxed text-white/80">
                    Estoy certificado por Anthropic como Claude Certified
                    Associate. Con Coding Latam formé a más de 1,500 personas en
                    Latinoamérica y dicté programas in-company para
                    organizaciones como Enotria y Coinrefri.
                  </p>
                  <p className="mt-4 text-lg leading-relaxed text-white/80">
                    Soy ingeniero de software desde 2016. Te enseño exactamente
                    lo que uso todos los días.
                  </p>
                </div>

                <div className="flex flex-col gap-7 rounded-2xl bg-white/[0.07] p-6 sm:flex-row sm:items-center sm:p-8">
                  {CON_MARCAS && (
                    <Logo
                      id="claude"
                      className="h-20 w-20 shrink-0 sm:h-24 sm:w-24"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-xl font-extrabold leading-snug sm:text-2xl">
                      Claude Certified Associate – Foundations
                    </p>
                    <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-lg text-white/80">
                      Certificación oficial emitida por{" "}
                      {CON_MARCAS ? (
                        <Image
                          src={anthropicWordmark}
                          alt="Anthropic"
                          sizes="160px"
                          className="h-4 w-auto"
                        />
                      ) : (
                        "Anthropic"
                      )}
                    </p>
                    {CON_MARCAS && (
                      <p className="mt-2 text-lg text-white/80">
                        Coding Latam es miembro del Claude Partner Network.
                      </p>
                    )}
                    <a
                      href="https://www.credly.com/badges/e90d057c-84b6-4814-9f23-838bc8071f65"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-block text-lg font-bold underline decoration-primary-400 decoration-4 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      Verificar en Credly
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <dl className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 border-t border-white/20 pt-12 text-center sm:grid-cols-3 lg:mt-20 lg:pt-16">
              {CIFRAS.map((c) => (
                <div
                  key={c.valor}
                  className="flex flex-col-reverse justify-end"
                >
                  <dt className="mx-auto mt-2 max-w-[24ch] text-balance text-base text-white/80 sm:text-lg">
                    {c.texto}
                  </dt>
                  <dd className="text-4xl font-extrabold tracking-tight sm:text-6xl">
                    {c.valor}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Testimonios. Son de otros cursos y la página lo dice: al terminar la
            primera edición, cambiarlos por los de Lánzalo. */}
        <section className={`${contenedor} py-20 lg:py-28`}>
          <h2 className={h2}>Ya aprendieron con Angelo</h2>
          <p className="mt-4 max-w-[60ch] text-lg text-[#4a4a4a]">
            Lo que cuentan los alumnos de otros cursos de Coding Latam. Esta es
            la primera edición de {NOMBRE}.
          </p>
          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#171717]">
              <iframe
                src="https://www.youtube-nocookie.com/embed/9HbxKQGKzhM"
                title="Lo que opinan los alumnos del curso de Claude"
                className="absolute inset-0 h-full w-full"
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                loading="lazy"
              />
            </div>
            <figure>
              <blockquote className="border-l-4 border-primary-400 pl-6 text-2xl font-extrabold leading-snug text-pretty sm:text-[1.7rem] sm:leading-snug">
                “Definitivamente ha sido muy divertido e interesante usar esta
                herramienta que desde ya la estoy usando en mi trabajo y
                proyectos personales.”
              </blockquote>
              <figcaption className="mt-6 pl-7">
                <span className="block text-lg font-bold">
                  Luis Fernando Ormachea
                </span>
                <span className="block text-base text-[#4a4a4a]">
                  NoSQL Team Lead en Aynitech
                </span>
                <a
                  href="https://www.linkedin.com/feed/update/urn:li:share:7445646280707604480/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-3 inline-block font-bold underline decoration-primary-400 decoration-4 underline-offset-4 ${foco}`}
                >
                  Ver su publicación
                </a>
              </figcaption>
            </figure>
          </div>
          <ul className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-16">
            {OPINIONES.map((o) => (
              <li key={o.nombre}>
                <figure className="flex h-full flex-col justify-between gap-6 rounded-3xl bg-white p-7">
                  <blockquote className="text-pretty text-lg font-bold leading-relaxed">
                    “{o.texto}”
                  </blockquote>
                  <figcaption>
                    <span className="block text-lg font-bold">{o.nombre}</span>
                    <span className="block text-base text-[#4a4a4a]">
                      {o.cargo}
                    </span>
                    <a
                      href={`https://www.linkedin.com/feed/update/urn:li:share:${o.publicacion}/`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Ver la publicación de ${o.nombre} en LinkedIn`}
                      className={`mt-3 inline-block font-bold underline decoration-primary-400 decoration-4 underline-offset-4 ${foco}`}
                    >
                      Ver su publicación
                    </a>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-base text-[#4a4a4a]">
            Las publicaciones son del curso “Claude Code desde cero”, 2026.
          </p>
        </section>

        {/* Inversión */}
        <section id="inversion" className="scroll-mt-16 bg-primary-400">
          <div
            className={`${contenedor} grid grid-cols-1 gap-12 py-20 lg:grid-cols-2 lg:items-center lg:py-28`}
          >
            <div>
              <h2 className="text-xl font-bold">Inversión por persona</h2>
              <Precio className="mt-3 text-7xl sm:text-8xl lg:text-9xl" />
              {PRECIO_NOTA && (
                <p className="mt-4 text-lg font-bold">{PRECIO_NOTA}</p>
              )}
              <p className="mt-5 max-w-[46ch] text-lg">
                Tu cuenta Claude Pro (US$ 20 al mes) se paga aparte, directo a
                Anthropic.
              </p>
            </div>
            <div>
              <ul className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                {[...contenido.incluyeCorto, ...EXTRAS].map((t, i) => {
                  const Icono = ICONOS_INCLUYE[i] ?? Check;
                  return (
                    <li
                      key={t}
                      className="flex items-center gap-3.5 text-lg font-bold leading-snug"
                    >
                      <Icono className="h-8 w-8 shrink-0" />
                      {t}
                    </li>
                  );
                })}
              </ul>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <BotonCupo />
                <BotonBrochure />
              </div>
              {!CHECKOUT_URL && (
                <p className="mt-4 max-w-[46ch] text-base">
                  Escríbenos por WhatsApp con tu idea. Te confirmamos{" "}
                  {SE_COORDINA}.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Preguntas frecuentes */}
        <section
          className={`${contenedor} grid grid-cols-1 gap-10 py-20 lg:grid-cols-[1fr_1.8fr] lg:py-28`}
        >
          <div>
            <h2 className={h2}>Antes de inscribirte</h2>
            <a
              href={CONSULTA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-6 inline-flex items-center gap-2 text-lg font-bold underline decoration-primary-400 decoration-4 underline-offset-4 ${foco}`}
            >
              <WhatsAppIcon className="h-5 w-5" />
              {WHATSAPP_VISIBLE}
            </a>
          </div>
          <div className="border-t border-[#171717]/15">
            <Pregunta pregunta="¿De verdad estará publicado el viernes?">
              <p>
                Esa es la meta, y por eso construyes una sola función. Depende
                de que asistas a las cinco clases. Lo que no prometemos son
                ventas.
              </p>
            </Pregunta>
            <Pregunta pregunta="¿Y si mi idea no está clara?">
              <p>
                Trae el problema que quieres resolver. El lunes lo recortamos
                hasta que quepa en una semana.
              </p>
            </Pregunta>
            <Pregunta pregunta="¿Será una app para descargar?">
              <p>
                No. Se abre con un enlace, desde cualquier celular o
                computadora.
              </p>
            </Pregunta>
            <Pregunta pregunta="¿De quién es lo que construyo?">
              <p>Tuyo. Las cuentas y el código quedan a tu nombre.</p>
            </Pregunta>
            {HORARIO && HORARIO_OTROS_PAISES && (
              <Pregunta pregunta="¿A qué hora es fuera de Perú?">
                <p>{HORARIO_OTROS_PAISES}</p>
              </Pregunta>
            )}
            <Pregunta pregunta="¿En qué se diferencia de Claude de 0 a 100?">
              <p>
                <Link
                  href="/claude"
                  className={`font-bold text-[#171717] underline underline-offset-4 ${foco}`}
                >
                  Claude de 0 a 100
                </Link>{" "}
                te enseña en 4 semanas a usar Claude en tu trabajo. {NOMBRE} es
                una semana para construir y publicar tu producto.
              </p>
            </Pregunta>
          </div>
        </section>

        <p className={`${contenedor} pb-10 text-sm text-[#4a4a4a]`}>
          Claude es una marca de Anthropic. Netlify, Supabase y GitHub son
          marcas de sus dueños. Coding Latam (Innodesign E.I.R.L.) es un
          programa independiente.
        </p>
      </main>

      {/* Barra fija en celular. El id hace que el botón flotante de WhatsApp
          suba para no taparla (ver globals.css, activo bajo 1280px). Va fuera
          de <main> para que el footer no se pinte encima. */}
      <div
        id="mobile-price-bar"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#171717]/15 bg-white px-4 py-3 lg:hidden"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate font-bold">{NOMBRE}, 5 días en vivo</p>
            <p className="truncate text-sm text-[#4a4a4a]">
              {soles(PRECIO)}
              {FECHAS
                ? `, ${FECHAS.replace(/ de \d{4}$/, "")}`
                : " por persona"}
            </p>
          </div>
          <a
            href={CUPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`shrink-0 rounded-lg bg-primary-400 px-4 py-3 font-bold ${foco}`}
          >
            Quiero mi cupo
          </a>
        </div>
      </div>
    </>
  );
}
