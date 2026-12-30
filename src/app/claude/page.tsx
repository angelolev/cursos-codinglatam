import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Download,
  Gift,
  Laptop,
  Plus,
  X,
} from "lucide-react";
import angeloImage from "@/assets/angelo-certificado.jpg";
import claudeSpark from "@/assets/claude-spark.png";
import { WhatsAppIcon } from "@/components/claude-brochure/primitives";
import { Certificacion } from "@/components/home/Certificacion";
import { Cifras } from "@/components/home/Cifras";
import { Asistente, SaleSolo } from "@/components/home/Resultados";
import { Testimonios } from "@/components/home/Testimonios";
import {
  boton,
  botonLinea,
  contenedor,
  enlace,
  foco,
  h2,
} from "@/components/home/estilos";
import { AlVer } from "@/app/lanzalo/AlVer";
import { Cupos, Reloj } from "@/app/lanzalo/dibujos";
import "@/app/lanzalo/lanzalo.css";
import "@/components/home/home.css";
import { Avance } from "./Avance";
import { Pago } from "./Pago";
import { Pendientes } from "./Pendientes";
import { Fechas, TeAvisa, TuCatalogo, TuMarca } from "./dibujos";
import {
  CUOTA_PEN,
  FECHA_FIN,
  FECHA_INICIO,
  FECHA_INICIO_CORTA,
  PROMO_PRICE_PEN,
  REGULAR_PRICE_PEN,
} from "./config";
import {
  AUDIENCIA,
  BROCHURE_CELULAR_URL,
  BROCHURE_URL,
  CHECKOUT_URL,
  CONSULTA_URL,
  CUPOS,
  DOLORES,
  DOS_PARTES_URL,
  ENTREGABLES,
  HERRAMIENTAS,
  LINKEDIN_URL,
  NIVELES,
  SESIONES,
  WHATSAPP_VISIBLE,
} from "./datos";

// Landing de "Claude de 0 a 100" con el diseño del inicio y de /lanzalo: papel,
// tinta y el dorado de la marca solo como relleno. Los textos largos están en
// ./datos.ts; la fecha y el precio, en ./config.ts.

const nuevaPestana = { target: "_blank", rel: "noopener noreferrer" } as const;
const seccion = `${contenedor} py-16 lg:py-28`;

const DIAS_DEL_CURSO = [12, 14, 19, 21, 26, 28, 2, 4];
// Mismo orden que ENTREGABLES.
const DIBUJOS = [Asistente, TuMarca, SaleSolo, TuCatalogo, TeAvisa];

const INCLUYE = [
  {
    titulo: "8 clases en vivo, 16 horas",
    texto:
      "Con práctica guiada: primero con archivos de ejemplo y luego con tu propio trabajo.",
  },
  {
    titulo: "Todas las clases grabadas",
    texto: "Con acceso ilimitado, por si un día no puedes o quieres repasar.",
  },
  {
    titulo: "Grupo privado con el instructor",
    texto: "Para resolver dudas entre clases, junto a tus compañeros.",
  },
  {
    titulo: "Certificación al finalizar",
    texto: "Recibes tu certificación de Coding Latam.",
  },
];

const NO_ES_PARA_TI = [
  "Quieres aprender a programar. Aquí usamos Claude para trabajar, no para escribir código.",
  "Buscas teoría sobre IA. Cada clase es práctica y termina con algo tuyo funcionando.",
];

const PREGUNTAS: { pregunta: string; respuesta: string[] }[] = [
  {
    pregunta: "¿Necesito saber programar o de tecnología?",
    respuesta: [
      "No. Si sabes explicar una idea por escrito, tienes lo necesario. Usamos Claude Code para crear tu web, pero conversando con Claude, sin escribir código.",
    ],
  },
  {
    pregunta: "Soy estudiante, ¿me sirve?",
    respuesta: [
      "Sí, y de cualquier carrera. Practicas con lo tuyo: entender documentos largos, analizar datos, escribir mejor y armar tus exposiciones.",
      "También ves cómo verificar lo que responde Claude y qué datos no compartir, para que el trabajo siga siendo tuyo.",
    ],
  },
  {
    pregunta: "¿Tengo que pagar Claude?",
    respuesta: [
      "Sí. Necesitas una cuenta Claude Pro (US$ 20 al mes), que no está incluida en la inscripción. Es el plan que incluye Claude Design, Cowork, Claude Code y Claude Duet, y basta con tenerla activa durante el programa.",
    ],
  },
  {
    pregunta: "¿Me sirve si ya uso ChatGPT o Claude?",
    respuesta: [
      "Sí. Pasas del chat ocasional a un sistema completo: proyectos, skills, diseño, tareas automáticas y tu propia web.",
    ],
  },
  {
    pregunta: "¿Y si no puedo conectarme en vivo?",
    respuesta: [
      "Todas las clases quedan grabadas con acceso ilimitado, y en el grupo privado puedes resolver tus dudas entre clases.",
    ],
  },
  {
    // Perú, Colombia y Ecuador son UTC-5 todo el año; México (Centro), UTC-6;
    // Argentina, UTC-3, y Chile, UTC-3 de setiembre a abril.
    pregunta: "Vivo fuera de Perú, ¿a qué hora es?",
    respuesta: [
      `Martes y jueves, del ${FECHA_INICIO} al ${FECHA_FIN}.`,
      "Lima, Bogotá y Quito: 8:00 a 10:00 p.m.",
      "Ciudad de México: 7:00 a 9:00 p.m.",
      "Buenos Aires y Santiago: 10:00 p.m. a 12:00 a.m.",
    ],
  },
  {
    pregunta: "¿Cómo pago y cómo me inscribo?",
    respuesta: [
      "Con el botón “Quiero mi cupo” pagas en Hotmart con tarjeta, en cuotas o con los métodos locales de tu país, y recibes la confirmación en tu correo.",
      `Si estás en Perú, también puedes pagar con Yape, Plin o transferencia y enviarnos tu comprobante por WhatsApp. El pago en 2 partes de ${CUOTA_PEN} se coordina por WhatsApp.`,
    ],
  },
  {
    pregunta: "¿Recibo certificado?",
    respuesta: ["Sí, al finalizar recibes tu certificación de Coding Latam."],
  },
  {
    pregunta: "¿Hasta cuándo me puedo inscribir?",
    respuesta: [
      `El precio de ${PROMO_PRICE_PEN} es válido hasta agotar los ${CUPOS} cupos. El curso empieza el martes ${FECHA_INICIO}.`,
    ],
  },
];

function BotonCupo({ className = "" }: { className?: string }) {
  return (
    <a href={CHECKOUT_URL} {...nuevaPestana} className={`${boton} ${className}`}>
      Quiero mi cupo
      <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
    </a>
  );
}

/** Un dato del curso con su dibujo. */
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
        <span className="flex h-14 items-end">{dibujo}</span>
        <span className="mt-3.5 text-balance text-base font-bold">
          {children}
        </span>
      </dd>
    </div>
  );
}

function Portada() {
  return (
    <section
      className={`${contenedor} grid grid-cols-1 items-center gap-14 pb-16 pt-12 lg:grid-cols-[1fr_1.08fr] lg:gap-12 lg:pb-20 lg:pt-12 xl:grid-cols-[1fr_1.2fr]`}
    >
      <div className="min-w-0">
        <h1 className="text-[3.5rem] font-extrabold leading-[1.08] tracking-tight sm:text-7xl sm:leading-[1.08] xl:text-[5.5rem] xl:leading-[1.08]">
          Claude de{" "}
          <span className="inline-block whitespace-nowrap rounded-md bg-primary-400 px-2 pb-[0.06em] leading-none">
            0 a 100
          </span>
        </h1>
        <p className="mt-6 max-w-[40ch] text-pretty text-xl leading-relaxed text-[#4a4a4a]">
          Estudia mejor, termina antes tu trabajo o saca adelante tu negocio,
          con Claude a tu lado. Empiezas desde cero y{" "}
          <strong className="text-[#171717]">
            no necesitas saber programar
          </strong>
          .
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <BotonCupo />
          <a href={DOS_PARTES_URL} {...nuevaPestana} className={botonLinea}>
            Pagar en 2 partes
          </a>
        </div>
        <p className="mt-5 text-lg text-[#4a4a4a]">
          <strong className="font-extrabold text-[#171717]">
            {PROMO_PRICE_PEN}
          </strong>
          , antes <s>{REGULAR_PRICE_PEN}</s>, o 2 partes de {CUOTA_PEN}.
        </p>

        {/* Quién enseña, desde el primer vistazo */}
        <div className="mt-9 flex items-center gap-4">
          <Image
            src={angeloImage}
            alt=""
            sizes="64px"
            className="h-16 w-16 shrink-0 rounded-full object-cover"
          />
          <p className="text-lg leading-snug">
            Con{" "}
            <a href={LINKEDIN_URL} {...nuevaPestana} className={enlace}>
              Angelo Leva
            </a>
            <span className="mt-1 flex items-center gap-1.5 font-bold">
              <BadgeCheck className="h-6 w-6 shrink-0 fill-primary-400" />
              Certificado por Anthropic
            </span>
          </p>
        </div>
      </div>

      <div className="mx-auto w-full min-w-0 max-w-xl lg:max-w-none">
        <Avance />
      </div>
    </section>
  );
}

function Datos() {
  return (
    <section
      aria-label="Fechas, horario, cupos y precio"
      className="border-y border-[#171717]/15"
    >
      <dl
        className={`${contenedor} grid grid-cols-2 gap-x-5 gap-y-9 py-10 sm:gap-x-10 lg:grid-cols-4`}
      >
        <Dato nombre="Fechas" dibujo={<Fechas dias={DIAS_DEL_CURSO} />}>
          Del {FECHA_INICIO} al {FECHA_FIN.replace(/ de \d{4}$/, "")}
        </Dato>
        <Dato nombre="Horario" dibujo={<Reloj franja={[20, 22]} />}>
          Martes y jueves, 8{"\u00a0"}a{"\u00a0"}10{"\u00a0"}p.m. (hora Perú)
        </Dato>
        <Dato
          nombre="Cupos"
          dibujo={
            // 20 personas no entran a tamaño completo en un celular angosto.
            <span className="origin-bottom max-[460px]:scale-[0.78]">
              <Cupos total={CUPOS} />
            </span>
          }
        >
          {CUPOS} cupos, en vivo y online
        </Dato>
        <Dato
          nombre="Precio"
          dibujo={
            <span className="text-[2.5rem] font-extrabold leading-none tracking-tight sm:text-5xl">
              {PROMO_PRICE_PEN}
            </span>
          }
        >
          Por persona, las 8 clases
        </Dato>
      </dl>
    </section>
  );
}

function TePasa() {
  return (
    <section className="bg-white">
      <div
        className={`${seccion} av-dolores grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16`}
      >
        <div>
          <h2 className={h2}>¿Te suena conocido?</h2>
          <AlVer className="mt-8 lg:mt-12">
            <Pendientes />
          </AlVer>
        </div>
        <div>
          <ul className="border-t-2 border-[#171717]">
            {DOLORES.map((d) => (
              <li
                key={d}
                className="border-b border-[#171717]/20 py-5 text-xl leading-snug sm:text-2xl sm:leading-snug"
              >
                {d}
              </li>
            ))}
          </ul>
          <p className="mt-7 text-xl font-extrabold leading-snug sm:text-2xl sm:leading-snug">
            En 4 semanas pasas de hacerle preguntas sueltas a la IA a tener tu
            propio sistema para estudiar, crear y trabajar con Claude.
          </p>
        </div>
      </div>
    </section>
  );
}

function TeLlevas() {
  return (
    <section>
      <div className={seccion}>
        <h2 className={h2}>Te llevas 5 cosas funcionando</h2>
        <p className="mt-4 max-w-[56ch] text-lg text-[#4a4a4a]">
          Las haces tú, con casos de tu carrera, tu trabajo o tu negocio, y sin
          escribir código.
        </p>
        <ul className="mt-10 grid grid-cols-1 gap-5 lg:mt-12 lg:grid-cols-6">
          {ENTREGABLES.map((e, i) => {
            const Dibujo = DIBUJOS[i];
            return (
              <li
                key={e.n}
                className={`rounded-3xl bg-white p-6 sm:p-8 ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}
              >
                <AlVer>
                  <Dibujo />
                </AlVer>
                <h3 className="mt-6 text-2xl font-extrabold leading-tight tracking-tight text-balance">
                  {e.title}
                </h3>
                <p className="mt-2 max-w-[46ch] text-lg text-[#4a4a4a]">
                  {e.text}
                </p>
                <p className="mt-4 text-base font-bold">Con {e.tag}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

const BLOQUES = [
  {
    semanas: "Semanas 1 y 2",
    titulo: "De tu primer chat a tu asistente",
    desde: 0,
  },
  { semanas: "Semanas 3 y 4", titulo: "Diseña, delega y construye", desde: 4 },
];

function Temario() {
  return (
    <section id="temario" className="scroll-mt-16">
      <div className={seccion}>
        <h2 className={h2}>Cada clase suma una pieza</h2>
        <p className="mt-4 max-w-[56ch] text-lg text-[#4a4a4a]">
          8 clases de 2 horas. Abre la que te dé curiosidad y mira lo que practicas.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-16">
          {BLOQUES.map((b) => (
            <div key={b.semanas}>
              <p className="text-lg font-bold text-[#4a4a4a]">{b.semanas}</p>
              <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                {b.titulo}
              </h3>
              <ol className="mt-6 border-t-2 border-[#171717]">
                {SESIONES.slice(b.desde, b.desde + 4).map((s) => (
                  <li key={s.n} className="border-b border-[#171717]/20">
                    <details className="hm-abre group [&_summary::-webkit-details-marker]:hidden">
                      <summary
                        className={`grid cursor-pointer list-none grid-cols-[auto_1fr_auto] gap-x-4 py-6 sm:gap-x-6 ${foco}`}
                      >
                        <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-400 text-2xl font-extrabold leading-none">
                          {s.n}
                        </span>
                        <span>
                          <span className="block text-base font-bold text-[#4a4a4a]">
                            {s.day}
                          </span>
                          <span className="block text-xl font-extrabold leading-snug text-balance sm:text-2xl sm:leading-snug">
                            {s.title}
                          </span>
                          <span className="mt-1.5 block text-lg leading-snug text-[#4a4a4a]">
                            Sales con {s.outcome}.
                          </span>
                        </span>
                        <Plus className="mt-6 h-6 w-6 shrink-0 transition-transform duration-200 group-open:rotate-45" />
                      </summary>
                      <ul className="space-y-2.5 pb-7 pl-16 pr-8 text-lg leading-snug sm:pl-[4.5rem]">
                        {s.items.map((t) => (
                          <li key={t} className="flex gap-3">
                            <Check
                              className="mt-1 h-4 w-4 shrink-0"
                              strokeWidth={4}
                            />
                            {t}
                          </li>
                        ))}
                      </ul>
                    </details>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-6 rounded-3xl bg-[#171717] p-6 text-white sm:flex-row sm:items-center sm:gap-9 sm:p-10">
          <Image
            src={claudeSpark}
            alt="Claude"
            className="h-16 w-16 shrink-0 sm:h-20 sm:w-20"
          />
          <div>
            <p className="text-2xl font-extrabold leading-snug text-balance">
              Todo con una sola cuenta de Claude
            </p>
            <p className="mt-2 text-lg leading-relaxed text-white/75">
              {HERRAMIENTAS.slice(0, -1).join(", ")} y {HERRAMIENTAS.at(-1)}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ParaQuien() {
  return (
    <section className="bg-white">
      <div className={seccion}>
        <h2 className={`${h2} max-w-[20ch]`}>
          Da igual tu carrera: aquí hay algo para ti
        </h2>
        <ul className="mt-10 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-3 lg:mt-14 lg:gap-x-16">
          {AUDIENCIA.map((a) => (
            <li key={a.title} className="border-t-4 border-primary-400 pt-5">
              <h3 className="text-2xl font-extrabold tracking-tight">
                {a.title}
              </h3>
              <p className="mt-2 max-w-[48ch] text-lg text-[#4a4a4a]">
                {a.text}
              </p>
            </li>
          ))}
        </ul>
        <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {NIVELES.map((n) => (
            <li key={n.title} className="rounded-3xl bg-[#f6f1e7] p-6 sm:p-8">
              <h3 className="text-xl font-extrabold">{n.title}</h3>
              <p className="mt-2 max-w-[48ch] text-lg text-[#4a4a4a]">
                {n.text}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-5 rounded-3xl border-2 border-[#171717]/20 p-6 sm:p-8">
          <h3 className="text-xl font-extrabold">No es para ti si…</h3>
          <ul className="mt-4 grid grid-cols-1 gap-4 text-lg text-[#4a4a4a] md:grid-cols-2 md:gap-x-16 lg:gap-x-24">
            {NO_ES_PARA_TI.map((t) => (
              <li key={t} className="flex gap-3">
                <X
                  className="mt-1 h-5 w-5 shrink-0 text-[#171717]"
                  strokeWidth={3}
                />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Incluye() {
  return (
    <section>
      <div
        className={`${seccion} grid grid-cols-1 gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20`}
      >
        <div>
          <h2 className={h2}>Lo que recibes</h2>
          <ul className="mt-8 border-t-2 border-[#171717]">
            {INCLUYE.map((x) => (
              <li
                key={x.titulo}
                className="flex gap-4 border-b border-[#171717]/20 py-5"
              >
                <Check className="mt-1 h-6 w-6 shrink-0" strokeWidth={3.5} />
                <div>
                  <h3 className="text-xl font-extrabold">{x.titulo}</h3>
                  <p className="mt-1 max-w-[48ch] text-lg text-[#4a4a4a]">
                    {x.texto}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-5">
          <div className="rounded-3xl bg-[#171717] p-6 text-white sm:p-10">
            <Gift className="h-10 w-10 text-primary-400" />
            <h3 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-balance">
              De regalo, el taller grabado “Claude Code para no programadores”
            </h3>
            <p className="mt-3 text-lg text-white/75">
              Valorizado en S/ 99, gratis con tu inscripción. Lo ves a tu ritmo.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-6 sm:p-10">
            <h3 className="text-2xl font-extrabold tracking-tight">
              Lo que necesitas
            </h3>
            <ul className="mt-5 space-y-5 text-lg">
              <li className="flex gap-4">
                <Laptop className="mt-0.5 h-7 w-7 shrink-0" />
                <p className="text-[#4a4a4a]">
                  <strong className="text-[#171717]">
                    Una computadora con Windows o macOS
                  </strong>{" "}
                  y buena conexión a internet.
                </p>
              </li>
              <li className="flex gap-4">
                <Image
                  src={claudeSpark}
                  alt=""
                  className="mt-0.5 h-7 w-7 shrink-0"
                />
                <p className="text-[#4a4a4a]">
                  <strong className="text-[#171717]">
                    Una cuenta Claude Pro
                  </strong>
                  , US$ 20 al mes. La pagas tú y no está incluida en la
                  inscripción.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Preguntas() {
  return (
    <section className="bg-white">
      <div
        className={`${seccion} grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.8fr]`}
      >
        <div>
          <h2 className={h2}>Lo que siempre me preguntan</h2>
          <p className="mt-5 text-lg text-[#4a4a4a]">¿Otra duda? Escríbeme.</p>
          <a
            href={CONSULTA_URL}
            {...nuevaPestana}
            className={`mt-2 inline-flex items-center gap-2 text-lg ${enlace}`}
          >
            <WhatsAppIcon className="h-5 w-5" />
            {WHATSAPP_VISIBLE}
          </a>
        </div>
        <div className="border-t-2 border-[#171717]">
          {PREGUNTAS.map((p) => (
            <details
              key={p.pregunta}
              className="hm-abre group border-b border-[#171717]/20 py-5 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary
                className={`flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold sm:text-xl ${foco}`}
              >
                {p.pregunta}
                <Plus className="h-6 w-6 shrink-0 transition-transform duration-200 group-open:rotate-45" />
              </summary>
              <div className="mt-3 max-w-[60ch] space-y-2 text-lg leading-relaxed text-[#4a4a4a]">
                {p.respuesta.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Cierre() {
  const descarga = `items-center gap-2 text-lg font-bold underline decoration-[#171717] decoration-2 underline-offset-4 ${foco}`;
  return (
    <section className="bg-primary-400">
      <div className={`${contenedor} py-16 lg:py-24`}>
        <h2 className="max-w-[16ch] text-4xl font-extrabold leading-[1.08] tracking-tight text-balance sm:text-6xl xl:text-7xl">
          Empezamos el martes {FECHA_INICIO}
        </h2>
        <p className="mt-5 max-w-[48ch] text-xl">
          Son 4 semanas y 8 clases en vivo. Tú pones tus casos, y yo te acompaño
          paso a paso.
        </p>
        <div className="mt-8 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
          <BotonCupo className="w-full sm:w-auto" />
          <a
            href={BROCHURE_CELULAR_URL}
            download="Claude de 0 a 100 - Brochure (celular).pdf"
            className={`inline-flex lg:hidden ${descarga}`}
          >
            <Download className="h-5 w-5" />
            Descargar brochure
          </a>
          <a
            href={BROCHURE_URL}
            download="Claude de 0 a 100 - Brochure.pdf"
            className={`hidden lg:inline-flex ${descarga}`}
          >
            <Download className="h-5 w-5" />
            Descargar brochure
          </a>
        </div>
      </div>
    </section>
  );
}

export default function ClaudeDe0a100Page() {
  return (
    <>
      <main className="hm-inicio w-full flex-grow overflow-x-clip bg-[#f6f1e7] pt-16 text-[#171717] selection:bg-primary-400 selection:text-[#171717]">
        <Portada />
        <Datos />
        <TePasa />
        <TeLlevas />
        <Certificacion cierre="Este curso no es técnico: te enseño lo que uso todos los días, sin que tengas que programar." />
        <Temario />
        <ParaQuien />
        <Incluye />
        <Cifras />
        <Testimonios />
        <Pago />
        <Preguntas />
        <Cierre />
        <p
          className={`${contenedor} pb-28 pt-8 text-sm text-[#4a4a4a] lg:pb-10`}
        >
          Claude y Claude Partner Network son marcas de Anthropic. Coding Latam
          (Innodesign E.I.R.L.) es un programa independiente. Los logos
          pertenecen a sus dueños. Las pantallas de ejemplo usan datos
          inventados.
        </p>
      </main>

      {/* Barra fija en celular. El id hace que el botón flotante de WhatsApp y
          el muñeco de Claude suban para no taparla. */}
      <div
        id="mobile-price-bar"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#171717]/15 bg-white px-4 py-3 text-[#171717] lg:hidden"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate font-bold">Claude de 0 a 100</p>
            <p className="truncate text-sm text-[#4a4a4a]">
              {PROMO_PRICE_PEN}, inicia {FECHA_INICIO_CORTA}
            </p>
          </div>
          <a
            href={CHECKOUT_URL}
            {...nuevaPestana}
            className={`shrink-0 rounded-lg bg-primary-400 px-4 py-3 font-bold ${foco}`}
          >
            Quiero mi cupo
          </a>
        </div>
      </div>
    </>
  );
}
