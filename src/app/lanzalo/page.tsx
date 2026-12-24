import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Download, Plus, X } from "lucide-react";
import angeloImage from "@/assets/angelo-devfest.jpg";
import { WhatsAppIcon } from "@/components/claude-brochure/primitives";
import { SemanaDemo } from "./SemanaDemo";
import contenido from "./contenido.json";
import {
  BROCHURE_URL,
  CHECKOUT_URL,
  CUPOS,
  EXTRAS,
  FECHA_INICIO,
  FECHAS,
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
// la marca solo como relleno. Los textos largos viven en ./contenido.json
// (los comparte el brochure) y los datos de cada edición en ./config.ts.

const CONSULTA_URL = waLink(
  `Hola, tengo una consulta sobre ${NOMBRE} (de idea a producto en 5 días).`,
);
const CUPO_URL =
  CHECKOUT_URL ??
  waLink(
    `Hola, quiero un cupo en ${NOMBRE} (de idea a producto en 5 días). Mi idea es: `,
  );

const DATOS = [
  { label: "Días", value: "Lunes a viernes, 2 horas al día" },
  { label: "Fechas", value: FECHAS ? mayuscula(FECHAS) : POR_CONFIRMAR },
  { label: "Hora", value: HORARIO ?? POR_CONFIRMAR },
  { label: "Cupos", value: CUPOS ? String(CUPOS) : POR_CONFIRMAR },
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
      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[#171717] px-7 py-4 text-lg font-bold text-white transition-colors hover:bg-[#3d3d3d] ${foco} ${className}`}
    >
      Quiero mi cupo
      <ArrowRight className="h-5 w-5" />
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
    <details className="group border-b border-[#171717]/15 py-5 [&_summary::-webkit-details-marker]:hidden">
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

export default function LanzaloPage() {
  return (
    <>
      <main className="w-full flex-grow bg-[#f6f1e7] pb-24 pt-16 text-[#171717] selection:bg-primary-400 selection:text-[#171717] lg:pb-0">
        {/* Portada */}
        <section
          className={`${contenedor} grid grid-cols-1 items-center gap-12 pb-16 pt-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pb-24 lg:pt-20`}
        >
          <div className="min-w-0">
            <p className="text-lg font-bold">
              {NOMBRE}, programa en vivo con Claude
            </p>
            <h1 className="mt-4 text-[2.6rem] font-extrabold leading-[1.1] tracking-tight text-balance sm:text-6xl xl:text-7xl xl:leading-[1.1]">
              Lleva tu idea a internet en{" "}
              <span className="inline-block whitespace-nowrap rounded-md bg-primary-400 px-2 pb-[0.06em] leading-none">
                5 días
              </span>{" "}
              de clases en vivo
            </h1>
            <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-[#4a4a4a]">
              De lunes a viernes, 2 horas al día, construyes con Claude la
              primera versión de tu producto y la publicas. Tú traes la idea. No
              necesitas saber programar.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <BotonCupo />
              <BotonBrochure />
            </div>
            {FECHAS && (
              <p className="mt-6 text-lg font-bold">{mayuscula(FECHAS)}</p>
            )}
            <p
              className={`${FECHAS ? "mt-1" : "mt-4"} text-base text-[#4a4a4a]`}
            >
              <strong className="text-[#171717]">{soles(PRECIO)}</strong> por
              persona. Claude Pro se paga aparte (US$ 20 al mes).
            </p>
          </div>

          <div className="min-w-0">
            <SemanaDemo />
          </div>
        </section>

        {/* Datos de la edición */}
        <section
          aria-label="Fechas y horario"
          className="border-y border-[#171717]/15"
        >
          <dl
            className={`${contenedor} grid grid-cols-2 gap-x-6 gap-y-6 py-8 lg:grid-cols-4`}
          >
            {DATOS.map((d) => (
              <div key={d.label}>
                <dt className="text-base text-[#4a4a4a]">{d.label}</dt>
                <dd className="mt-1 text-lg font-bold leading-snug">
                  {d.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Temario */}
        <section
          id="temario"
          className={`${contenedor} scroll-mt-20 py-20 lg:py-28`}
        >
          <h2 className={h2}>Qué haces cada día</h2>
          <p className="mt-4 max-w-[60ch] text-lg text-[#4a4a4a]">
            Cada clase termina con algo hecho. La del día siguiente empieza
            desde ahí.
          </p>
          <ol className="mt-12">
            {contenido.dias.map((d) => (
              <li
                key={d.dia}
                className="grid grid-cols-1 gap-x-10 gap-y-5 border-t border-[#171717]/15 py-9 lg:grid-cols-[11rem_1fr_19rem]"
              >
                <p className="text-2xl font-extrabold lg:text-3xl">{d.dia}</p>
                <div>
                  <h3 className="text-xl font-bold lg:text-2xl">{d.titulo}</h3>
                  <ul className="mt-3 max-w-[58ch] list-disc space-y-1.5 pl-5 text-base leading-relaxed text-[#4a4a4a] marker:text-[#171717]/40">
                    {d.pasos.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
                <div className="self-start rounded-xl bg-white p-5">
                  <p className="text-sm font-bold text-[#4a4a4a]">
                    Terminas con
                  </p>
                  <p className="mt-1 font-bold leading-snug">{d.resultado}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Alcance */}
        <section className="bg-white">
          <div className={`${contenedor} py-20 lg:py-28`}>
            <h2 className={h2}>Qué entra en una semana y qué no</h2>
            <p className="mt-4 max-w-[60ch] text-lg text-[#4a4a4a]">
              Sales con una primera versión pequeña que funciona, para
              mostrarla, probarla con gente real y decidir qué sigue.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2">
              <div>
                <h3 className="text-xl font-bold">Sí entra</h3>
                <ul className="mt-5 space-y-4">
                  {contenido.cabe.map((t) => (
                    <li key={t} className="flex items-start gap-3 text-lg">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-400">
                        <Check className="h-4 w-4" strokeWidth={3} />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-bold">No entra</h3>
                <ul className="mt-5 space-y-4">
                  {contenido.noCabe.map((t) => (
                    <li
                      key={t}
                      className="flex items-start gap-3 text-lg text-[#4a4a4a]"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#171717]/[0.07]">
                        <X className="h-4 w-4" strokeWidth={3} />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <h3 className="mt-20 text-2xl font-extrabold sm:text-3xl">
              Así se recorta una idea grande
            </h3>
            <dl className="mt-6">
              {contenido.ideas.map((i) => (
                <div
                  key={i.idea}
                  className="grid grid-cols-1 gap-x-8 gap-y-1.5 border-t border-[#171717]/15 py-5 md:grid-cols-[1fr_1.4fr]"
                >
                  <dt className="text-lg text-[#4a4a4a]">{i.idea}</dt>
                  <dd className="flex items-start gap-3 text-lg font-bold">
                    <ArrowRight className="mt-1 h-5 w-5 shrink-0" />
                    {i.version}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Para quién */}
        <section className={`${contenedor} py-20 lg:py-28`}>
          <h2 className={h2}>Es para ti si…</h2>
          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3">
            {contenido.paraQuien.map((p) => (
              <div
                key={p.titulo}
                className="border-t-4 border-primary-400 pt-5"
              >
                <h3 className="text-xl font-bold">{p.titulo}</h3>
                <p className="mt-2 text-base leading-relaxed text-[#4a4a4a]">
                  {p.texto}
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
          <div
            className={`${contenedor} grid grid-cols-1 gap-12 py-20 lg:grid-cols-[1fr_1.6fr] lg:py-28`}
          >
            <div>
              <h2 className={h2}>Qué necesitas</h2>
              <ul className="mt-6 space-y-3">
                {contenido.necesitas.map((n) => (
                  <li key={n} className="flex items-start gap-3 text-lg">
                    <Check className="mt-1 h-5 w-5 shrink-0" strokeWidth={3} />
                    {n}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-extrabold">
                Las cuentas que usamos y lo que cuestan
              </h3>
              <ul className="mt-5">
                {contenido.cuentas.map((c) => (
                  <li
                    key={c.nombre}
                    className="grid grid-cols-[1fr_auto] gap-x-6 border-t border-[#171717]/15 py-4"
                  >
                    <div>
                      <p className="text-lg font-bold">{c.nombre}</p>
                      <p className="mt-0.5 text-base text-[#4a4a4a]">{c.uso}</p>
                    </div>
                    <div className="text-right">
                      <p className="whitespace-nowrap text-lg font-bold">
                        {c.costo}
                      </p>
                      <p className="text-sm text-[#4a4a4a]">{c.nota}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="border-t border-[#171717]/15 pt-4 text-sm leading-relaxed text-[#4a4a4a]">
                {contenido.cuentasNota}
              </p>
            </div>
          </div>
        </section>

        {/* Instructor */}
        <section className="bg-white">
          <div
            className={`${contenedor} grid grid-cols-1 items-center gap-10 py-20 md:grid-cols-[20rem_1fr] lg:gap-16 lg:py-28`}
          >
            <Image
              src={angeloImage}
              alt="Angelo Leva dando una charla"
              placeholder="blur"
              sizes="(min-width: 768px) 320px, 100vw"
              className="aspect-[4/5] w-full max-w-xs rounded-2xl object-cover"
            />
            <div>
              <h2 className={h2}>Te acompaña Angelo Leva</h2>
              <div className="mt-6 max-w-[62ch] space-y-4 text-lg leading-relaxed text-[#4a4a4a]">
                <p>
                  Ingeniero de software desde 2016 y certificado por Anthropic
                  como Claude Certified Associate. Es Senior Software Engineer
                  en Tranzact, donde fue pionero en integrar IA al trabajo de
                  desarrollo.
                </p>
                <p>
                  Con Coding Latam ha formado a más de 500 personas en IA.
                  También lidera GDG Tacna, la comunidad de desarrolladores del
                  sur del Perú.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-base font-bold">
                <a
                  href="https://www.credly.com/badges/e90d057c-84b6-4814-9f23-838bc8071f65"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`underline decoration-primary-400 decoration-4 underline-offset-4 ${foco}`}
                >
                  Ver su certificación en Credly
                </a>
                <a
                  href="https://www.linkedin.com/in/angeloleva/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`underline decoration-primary-400 decoration-4 underline-offset-4 ${foco}`}
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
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
                En soles peruanos, por la semana completa. No incluye tu cuenta
                Claude Pro (US$ 20 al mes), que pagas directo a Anthropic.
              </p>
            </div>
            <div>
              <ul className="space-y-4">
                {[...contenido.incluye, ...EXTRAS].map((t) => (
                  <li
                    key={t}
                    className="flex items-start gap-3 text-lg font-semibold"
                  >
                    <Check className="mt-1 h-5 w-5 shrink-0" strokeWidth={3} />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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
            <Pregunta pregunta="¿Necesito saber programar?">
              <p>
                No. Claude escribe el código. Tu trabajo es decidir qué se
                construye, probarlo y explicar qué cambiar, y eso es lo que
                practicas cada día.
              </p>
            </Pregunta>
            <Pregunta pregunta="¿Y si mi idea no está clara?">
              <p>
                Trae el problema que quieres resolver. El lunes lo dedicamos a
                recortarlo hasta que quepa en una semana.
              </p>
            </Pregunta>
            <Pregunta pregunta="¿De verdad estará publicado el viernes?">
              <p>
                Esa es la meta, y por eso elegimos una sola función y publicamos
                una versión de prueba desde el jueves. Depende de que asistas a
                las cinco clases y te pongas al día si te atrasas. Lo que no
                prometemos son ventas.
              </p>
            </Pregunta>
            <Pregunta pregunta="¿Será una app para descargar?">
              <p>
                Será una aplicación web: se abre con un enlace desde cualquier
                celular o computadora. No se publica en App Store ni en Google
                Play.
              </p>
            </Pregunta>
            <Pregunta pregunta="¿Qué más tengo que pagar?">
              <p>
                Tu cuenta Claude Pro, US$ 20 al mes. Las demás cuentas empiezan
                con un plan gratuito, y un dominio propio es opcional.
              </p>
            </Pregunta>
            <Pregunta pregunta="¿De quién es lo que construyo?">
              <p>
                Tuyo. Las cuentas y el código quedan a tu nombre, así que puedes
                seguir mejorándolo cuando termine la semana.
              </p>
            </Pregunta>
            <Pregunta pregunta="¿En qué se diferencia de Claude de 0 a 100?">
              <p>
                <Link
                  href="/claude"
                  className={`font-bold text-[#171717] underline underline-offset-4 ${foco}`}
                >
                  Claude de 0 a 100
                </Link>{" "}
                te enseña en 4 semanas a usar Claude en tu trabajo: correos,
                documentos, diseño y automatización. {NOMBRE} es una semana
                dedicada a una sola cosa, construir y publicar tu producto.
              </p>
            </Pregunta>
            <Pregunta pregunta="¿Cuándo empieza y a qué hora es?">
              <p>
                {FECHA_INICIO
                  ? `El ${FECHA_INICIO}. ${HORARIO ? `Las clases son de ${HORARIO}.` : "La hora está por confirmar: escríbenos por WhatsApp y te avisamos."}`
                  : "La fecha y la hora están por confirmar. Escríbenos por WhatsApp y te avisamos apenas se abra la inscripción."}
              </p>
              {HORARIO && HORARIO_OTROS_PAISES && (
                <p className="mt-3">{HORARIO_OTROS_PAISES}</p>
              )}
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
