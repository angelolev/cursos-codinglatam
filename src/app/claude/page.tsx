"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Check,
  ArrowRight,
  BadgeCheck,
  Video,
  CalendarDays,
  Download,
  Gift,
  Plus,
  X,
} from "lucide-react";
import { WaitlistAvatar } from "@/types/waitlist";
import {
  Eyebrow,
  cardClass,
  TopAccent,
  TerminalSnippet,
  LinkedInIcon,
  PEFlag,
  COFlag,
  ECFlag,
  MXFlag,
  ARFlag,
  CLFlag,
  useScrollReveal,
} from "@/components/claude-brochure";
import angeloCertificadoImage from "@/assets/angelo-certificado.jpg";
import yapeImage from "@/assets/yape.svg";
import plinImage from "@/assets/plin.svg";
import yapeQR from "@/assets/yape-qr.jpeg";
import claudeSpark from "@/assets/claude-spark.png";
import anthropicWordmark from "@/assets/anthropic-wordmark.png";
import {
  FECHA_INICIO,
  FECHA_INICIO_CORTA,
  ANIO,
  FECHA_FIN,
  REGULAR_PRICE_PEN,
  PROMO_PRICE_PEN,
  PROMO_LABEL,
  CUOTA_PEN,
} from "./config";

// Contenido basado en el brochure "Claude de 0 a 100 - Brochure Navidad A4".

const FECHAS_SESIONES = "Enero 12, 14, 19, 21, 26 y 28 · Febrero 2 y 4";
const HORARIO_CURSO = "8:00 – 10:00 PM (hora Perú)";
const CUPOS = 20;
const CONTACTO_WHATSAPP = "+51 964225808";
const WHATSAPP_BASE = "https://wa.me/51964225808?text=";
const CONTACTO_WHATSAPP_URL =
  WHATSAPP_BASE +
  encodeURIComponent(
    "Hola, quiero separar mi cupo en Claude de 0 a 100 (inicia el 12 de enero) con el precio de Navidad."
  );

// Checkout de Hotmart (tarjeta, cuotas y métodos locales de cada país): es el
// destino de todos los botones principales. El precio se fija en el panel
// de Hotmart. Yape, Plin,
// transferencia (solo Perú) y el pago en 2 partes siguen yendo por WhatsApp.
// En el Meta Pixel (layout) los clics a Hotmart cuentan como
// "InitiateCheckout" y los de WhatsApp como "Contact".
// "off=816qvirb" es la oferta de Navidad (S/ 399); sin ella Hotmart cobra S/ 499.
// Sin "checkoutMode=10" a propósito: ese checkout personalizado muestra el
// contenido de "Claude para Negocios". Volver a ponerlo solo si se actualiza
// en el panel de Hotmart.
const CHECKOUT_URL = "https://pay.hotmart.com/T107518538H?off=816qvirb";
const CHECKOUT_NOTE =
  "Pago seguro con Hotmart desde cualquier país · Tarjeta, cuotas y métodos locales";

// Bono para todos los inscritos.
const BONO_TITULO = "Claude Code para no programadores";
const BONO_VALOR = "S/ 99";

// Insignia pública en Credly de la certificación "Claude Certified Associate
// – Foundations" de Angelo Leva (emitida por Anthropic, vence el 6/11/2027).
const CERTIFICACION_URL =
  "https://www.credly.com/badges/e90d057c-84b6-4814-9f23-838bc8071f65";

// Perfil de LinkedIn del instructor: enlazado desde su nombre.
const LINKEDIN_URL = "https://www.linkedin.com/in/angeloleva/";

// Brochure de Navidad en dos versiones: A4 para computadora y vertical para
// celular. Hasta tablet (iPad en vertical, < 1024px) se ofrece la de celular.
const BROCHURE_URL = "/brochures/claude-de-0-a-100.pdf";
const BROCHURE_MOBILE_URL = "/brochures/claude-de-0-a-100-celular.pdf";

// Clases literales para que Tailwind las detecte: la versión celular se ve
// por debajo de `lg` y la de computadora desde `lg`.
const BROCHURE_VISIBILITY = {
  flex: { mobile: "flex lg:hidden", desktop: "hidden lg:flex" },
  "inline-flex": {
    mobile: "inline-flex lg:hidden",
    desktop: "hidden lg:inline-flex",
  },
} as const;

// Botón de descarga del brochure: muestra la versión adecuada según el
// ancho de pantalla.
function BrochureDownload({
  className,
  display = "inline-flex",
}: {
  className: string;
  display?: keyof typeof BROCHURE_VISIBILITY;
}) {
  const v = BROCHURE_VISIBILITY[display];
  return (
    <>
      <a
        href={BROCHURE_MOBILE_URL}
        download="Claude de 0 a 100 - Brochure Navidad (celular).pdf"
        className={`${v.mobile} ${className}`}
      >
        <Download className="h-4 w-4" />
        Descargar brochure (PDF)
      </a>
      <a
        href={BROCHURE_URL}
        download="Claude de 0 a 100 - Brochure Navidad.pdf"
        className={`${v.desktop} ${className}`}
      >
        <Download className="h-4 w-4" />
        Descargar brochure (PDF)
      </a>
    </>
  );
}

const DESCUENTO = "20% off";

// Pago en 2 partes, sin recargo: la primera separa el cupo y la segunda se
// paga hasta el día de inicio. No hay link de Mercado Pago por cuota, así que
// se coordina por WhatsApp.
const CUOTAS = `2 × ${CUOTA_PEN}`;
const PAGO_2_PARTES_URL =
  WHATSAPP_BASE +
  encodeURIComponent(
    "Hola, quiero separar mi cupo en Claude de 0 a 100 (inicia el 12 de enero) pagando en 2 partes de S/ 199.50."
  );

// Mismo horario real (8:00 – 10:00 PM hora Perú) convertido a la hora
// local de cada país. Perú, Colombia y Ecuador son UTC-5 todo el año;
// México (zona Centro) es UTC-6 fijo desde 2022; Argentina es UTC-3 fijo y
// Chile está en horario de verano (UTC-3) de setiembre a abril. Si la
// cohorte cae fuera de ese rango, revisar la fila de Chile.
const HORARIOS_PAIS = [
  {
    flags: [PEFlag, COFlag, ECFlag],
    cities: "Lima, Bogotá, Quito",
    time: "8:00 – 10:00 PM",
  },
  { flags: [MXFlag], cities: "Ciudad de México", time: "7:00 – 9:00 PM" },
  {
    flags: [ARFlag, CLFlag],
    cities: "Buenos Aires, Santiago",
    time: "10:00 PM – 12:00 AM",
  },
];

// Lista de beneficios del sidebar de inscripción.
const SIDEBAR_BENEFITS = [
  "8 clases en vivo · 16 horas",
  "5 entregables propios, sin escribir código",
  "Clases grabadas con acceso ilimitado",
  "Certificación al finalizar",
  "Grupo privado con el instructor",
];

// Paleta Coding Latam (Figma): tarjetas en Eerie Black-900 con borde Onyx.
const brandCard = cardClass
  .replace("border-white/10", "border-[#3d3d3d]")
  .replace(
    "from-white/[0.055] to-white/[0.015]",
    "from-[#1e1e1e] to-[#1e1e1e]"
  );

// Tarjeta destacada: borde un poco más claro. El amarillo (Ronchi) queda
// solo para botones, precio y palabras destacadas.
const promoCard = brandCard.replace("border-[#3d3d3d]", "border-[#5a5a5a]");

// Destellos decorativos del brochure de Navidad.
function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`pointer-events-none absolute text-white/40 ${className}`}
    >
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" />
    </svg>
  );
}

// Círculo numerado de los pasos (pago en 2 partes, inscripción).
function StepNumber({ n }: { n: number }) {
  return (
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-[#171717]">
      {n}
    </span>
  );
}

// Título de sección al estilo del brochure: "// EYEBROW" + título con una
// parte resaltada en Ronchi (el <span> hijo).
function SectionTitle({
  eyebrow,
  children,
}: {
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-10">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2
        className="text-[1.9rem] leading-tight md:text-[2.6rem] font-extrabold tracking-tight text-white mt-3"
      >
        {children}
      </h2>
    </div>
  );
}

// Pregunta frecuente plegable (<details> nativo: accesible y sin estado).
function FaqItem({
  question,
  children,
}: {
  question: string;
  children: React.ReactNode;
}) {
  return (
    <details className="group border-b border-[#3d3d3d] py-5 [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-lg font-bold text-white transition-colors hover:text-white/80">
        {question}
        <Plus className="h-5 w-5 shrink-0 text-white/50 transition-transform duration-200 group-open:rotate-45" />
      </summary>
      <div className="mt-3 space-y-2 text-base text-[#b5b5b5]">{children}</div>
    </details>
  );
}

export default function ClaudeDe0a100Page() {
  const contentRef = useRef<HTMLDivElement>(null);
  useScrollReveal(contentRef);

  const [avatars, setAvatars] = useState<WaitlistAvatar[]>([]);
  const [avatarsLoading, setAvatarsLoading] = useState(true);

  useEffect(() => {
    async function fetchAvatars() {
      try {
        const response = await fetch("/api/users/random");
        const data = await response.json();
        if (data.users && data.users.length >= 3) {
          setAvatars(data.users.slice(0, 3));
        }
      } catch (error) {
        console.error("Failed to load avatars:", error);
      } finally {
        setAvatarsLoading(false);
      }
    }
    fetchAvatars();
  }, []);

  // ¿Para quién es?
  const audiencia = [
    {
      title: "Profesionales y equipos",
      text: "Coordinadores, analistas, docentes, áreas comerciales y administrativas que quieren ahorrar horas en informes, correos y análisis.",
    },
    {
      title: "Emprendedores",
      text: "Dueños de negocio que necesitan contenido, presentaciones y su propia web sin contratar a un diseñador ni a un programador.",
    },
    {
      title: "Si nunca usaste IA",
      text: "Empezamos desde cero. Si sabes explicar una idea por escrito, ya tienes lo necesario para seguir el programa.",
    },
    {
      title: "Si ya usas ChatGPT o Claude",
      text: "Pasas del chat ocasional a un sistema completo: proyectos, skills, diseño, tareas automáticas y apps.",
    },
  ];

  // Herramientas que se usan en el programa.
  const herramientas = [
    "Chat",
    "Proyectos",
    "Conectores",
    "Skills",
    "Estilos",
    "Claude Design",
    "Cowork",
    "Claude Code",
    "Claude Duet",
  ];

  // Lo que te llevas: 5 entregables propios.
  const entregables = [
    {
      n: "01",
      tag: "Proyectos y Skills",
      title: "Un asistente que conoce tu negocio",
      text: "Con tus documentos, precios y tono, listo para redactar tus correos y las respuestas a tus clientes, que copias y envías por WhatsApp.",
    },
    {
      n: "02",
      tag: "Claude Design",
      title: "Crea tu marca digital desde cero",
      text: "Tu logo, colores, presentaciones y piezas para redes, diseñados conversando con Claude. Sin saber de diseño.",
    },
    {
      n: "03",
      tag: "Cowork",
      title: "Automatiza tareas y delega trabajo a Claude",
      text: "Un encargo completo sobre tus archivos o un reporte programado que se repite solo.",
    },
    {
      n: "04",
      tag: "Claude Code",
      title: "Tu catálogo web con pedidos por WhatsApp",
      text: "Tu web con tus productos, publicada en internet: el cliente arma su pedido y con un botón te lo envía a tu WhatsApp.",
    },
    {
      n: "05",
      tag: "Claude Duet",
      title: "Un agente que trabaja por ti y te avisa",
      text: "Revisa tu correo y tu calendario, te manda un resumen cada mañana y te prepara el trabajo para que solo lo apruebes.",
    },
  ];

  // Temario: 8 sesiones de 2 horas en 4 semanas, martes y jueves. Cada clase
  // suma una pieza al sistema de trabajo del alumno.
  const sesiones = [
    {
      n: 1,
      day: "Mar 12 ene",
      title: "Tu primer día con Claude",
      items: [
        "La fórmula para pedir bien: contexto, tarea, formato y ejemplo",
        "Iterar en el chat y usar Claude desde tu celular",
        "Qué datos no compartir y cómo verificar sus respuestas",
      ],
      outcome: "tu guía personal para pedirle cualquier cosa a Claude",
    },
    {
      n: 2,
      day: "Jue 14 ene",
      title: "Escribe en 10 minutos lo que te tomaba una hora",
      items: [
        "Correos difíciles, propuestas y cotizaciones",
        "Posts y mensajes para tus clientes",
        "Estilos: que escriba con tu tono y tu voz",
      ],
      outcome: "tu estilo configurado y tu primera propuesta lista",
    },
    {
      n: 3,
      day: "Mar 19 ene",
      title: "Tus Excel, PDFs e investigaciones, resueltos",
      items: [
        "Analizar un Excel y convertirlo en un dashboard",
        "Resumir y consultar documentos largos",
        "Investigar en la web: competencia, proveedores y precios",
      ],
      outcome: "un dashboard hecho con tus propios datos",
    },
    {
      n: 4,
      day: "Jue 21 ene",
      title: "Un asistente que conoce tu negocio y a tus clientes",
      items: [
        "Proyectos con tus documentos, precios y políticas",
        "Skills: plantillas y procesos que se reutilizan solos",
        "Respuestas a tus clientes con tu tono, listas para copiar en WhatsApp, y análisis de chats exportados (pedidos, pendientes y preguntas frecuentes)",
      ],
      outcome: "tu asistente de atención al cliente listo para usar",
    },
    {
      n: 5,
      day: "Mar 26 ene",
      title: "Diseña sin ser diseñador",
      items: [
        "Claude Design: presentaciones y piezas visuales",
        "Aplicar tu marca: logo, colores y tipografía",
        "Ajustar el diseño conversando y exportarlo",
      ],
      outcome: "una presentación con tu marca, lista para usar",
    },
    {
      n: 6,
      day: "Jue 28 ene",
      title: "Claude conectado a tus herramientas y trabajando por ti",
      items: [
        "Conectores: Gmail, Google Calendar y Google Drive",
        "Cowork: encargar trabajos sobre tus archivos y carpetas",
        "Tareas programadas: un reporte semanal que se arma solo",
      ],
      outcome:
        "tu correo y agenda conectados y una tarea automática funcionando",
    },
    {
      n: 7,
      day: "Mar 2 feb",
      title: "Tu catálogo web con pedidos por WhatsApp",
      items: [
        "Claude Code para alguien que no programa",
        "Tu web con catálogo y una página para cada producto",
        "Un botón que envía el pedido del cliente a tu WhatsApp, y tu web publicada en internet",
      ],
      outcome: "tu catálogo en línea recibiendo pedidos",
    },
    {
      n: 8,
      day: "Jue 4 feb",
      title: "Claude Duet: un agente que te escribe primero",
      items: [
        "Qué es Claude Duet y en qué se diferencia del chat de Claude",
        "Conectar tu correo, tu calendario y tus apps de trabajo",
        "Tu resumen de cada mañana: prioridades, pendientes y reuniones del día",
        "Delegarle tareas y aprobar antes de que actúe · certificación",
      ],
      outcome: "Claude Duet trabajando para ti y avisándote lo importante",
    },
  ];

  // Qué incluye tu inscripción.
  const inclusions = [
    {
      title: "8 clases en vivo · 16 horas",
      text: "Martes y jueves de 8 a 10 p.m. (Perú), con práctica guiada sobre tus propios casos.",
    },
    {
      title: "Todas las clases grabadas, con acceso ilimitado",
      text: "Si un día no puedes conectarte, o quieres repasar, cada clase queda disponible para ti.",
    },
    {
      title: "Grupo privado con el instructor",
      text: "Para resolver dudas entre clases junto a tus compañeros.",
    },
    {
      title: "Certificación al finalizar",
      text: "Recibes tu certificación de Coding Latam.",
    },
  ];

  // ¿Te pasa esto? Los dolores del público antes del curso.
  const dolores = [
    "Pasas horas en correos, informes y Excel que se repiten cada semana, y el día no te alcanza.",
    "Sabes que la IA te puede ayudar, pero no sabes por dónde empezar ni qué pedirle.",
    "Ya probaste ChatGPT o Claude, pero lo usas como un buscador y no como un asistente que trabaja por ti.",
  ];

  // Cómo aprendes.
  const metodologia = [
    {
      title: "En vivo y grabado",
      text: "Clases por videollamada con preguntas en tiempo real. Todas se graban y quedan para ti con acceso ilimitado.",
    },
    {
      title: "Con tus propios casos",
      text: "Cada sesión tiene práctica guiada: primero con archivos de ejemplo y luego con tu propio trabajo.",
    },
    {
      title: "Grupo privado",
      text: "Un grupo con el instructor y tus compañeros para resolver dudas entre clases.",
    },
    {
      title: "Certificación",
      text: "Al finalizar el programa recibes tu certificación de Coding Latam.",
    },
  ];

  // Testimonios de alumnos: capturas estáticas de posts de LinkedIn en
  // vez de <iframe> embed, porque LinkedIn muestra un modal de "abrir la
  // app" que tapa el post cuando el visitante no tiene sesión iniciada
  // (frecuente en mobile). Para actualizar: capturar el post público a
  // 460px de ancho y guardarlo en /public/testimonios.
  const testimonials: { image: string; href: string; height: number }[] = [
    {
      image: "/testimonios/testimonio-01.png",
      href: "https://www.linkedin.com/feed/update/urn:li:share:7465867780463001600/",
      height: 535,
    },
    {
      image: "/testimonios/testimonio-02.png",
      href: "https://www.linkedin.com/feed/update/urn:li:share:7447303531075764224/",
      height: 535,
    },
    {
      image: "/testimonios/testimonio-03.png",
      href: "https://www.linkedin.com/feed/update/urn:li:share:7445646280707604480/",
      height: 598,
    },
    {
      image: "/testimonios/testimonio-04.png",
      href: "https://www.linkedin.com/feed/update/urn:li:share:7446270449925124096/",
      height: 535,
    },
  ];

  return (
    <main
      className="pt-24 pb-28 xl:pb-16 mx-auto w-full max-w-7xl sm:px-6 px-4 lg:px-0 xl:grid xl:grid-cols-[1fr_360px] xl:gap-8 xl:items-start flex-grow min-w-0 [--accent:#9a9a9a] [--accent-deep:#9a9a9a]"
    >
      {/* Fondo de layout de la marca (Eerie Black). */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-20 bg-[#171717]" />
      <div ref={contentRef} className="xl:min-w-0">
        {/* Hero Section (portada del brochure) */}
        <div className="relative text-center mb-16">
          {/* Ambient glow + faint grid backdrop */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-[-6rem] -z-10 h-[28rem] w-[42rem] max-w-[100vw] -translate-x-1/2 rounded-full bg-white/[0.04] blur-[120px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-[-6rem] -z-10 h-[26rem] opacity-[0.12] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />

          <div className="inline-flex items-center gap-2 rounded-full border border-[#3d3d3d] bg-white/5 px-4 py-1.5 mb-8">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.08em] md:tracking-[0.2em] text-white/70">
              Promo de Navidad · Enero {ANIO}
            </span>
          </div>

          <h1 className="relative mx-auto w-fit text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.05]">
            {/* Destellos navideños, como en la portada del brochure */}
            <Sparkle className="-right-8 -top-4 h-5 w-5 md:-right-12 md:h-7 md:w-7" />
            <Sparkle className="-left-6 bottom-2 h-3 w-3 opacity-70 md:-left-10 md:h-4 md:w-4" />
            <Sparkle className="-right-4 bottom-0 h-3 w-3 opacity-60 md:-right-7" />
            Claude
            <br />
            de{" "}
            <span
              className="text-primary-400 drop-shadow-[0_0_30px_rgba(236,176,51,0.35)]"
            >
              0 a 100
            </span>
          </h1>

          <p className="text-lg md:text-xl text-[#b5b5b5] max-w-2xl mx-auto mb-6">
            De nunca haber usado IA a tener tu propio sistema de trabajo con
            Claude: correos, documentos, datos, atención a tus clientes,
            diseño, tu propia web y un agente que trabaja por ti,{" "}
            <strong className="text-white">sin saber programar</strong>.
          </p>

          {/* Quién enseña, desde el primer vistazo */}
          <div className="mb-8 inline-flex items-center gap-3 sm:gap-4 rounded-full border border-[#d97757]/40 bg-[#1e1e1e] py-2 pl-2 pr-5 sm:pr-7 text-left shadow-[0_0_40px_-12px_rgba(217,119,87,0.45)]">
            <span className="relative shrink-0">
              <Image
                src={angeloCertificadoImage}
                alt="Angelo Leva"
                width={64}
                height={64}
                className="h-14 w-14 sm:h-16 sm:w-16 rounded-full object-cover ring-2 ring-[#d97757]/70"
              />
              {/* Chispa de Claude como sello sobre la foto */}
              <span className="absolute -bottom-0.5 -right-0.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#1e1e1e] bg-[#262626]">
                <Image
                  src={claudeSpark}
                  alt=""
                  aria-hidden
                  width={16}
                  height={16}
                  className="h-3.5 w-3.5"
                />
              </span>
            </span>
            <div>
              <p className="text-base sm:text-lg text-[#b5b5b5] leading-tight">
                Aprende con{" "}
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
                >
                  Angelo Leva
                </a>
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-sm sm:text-base font-semibold text-[#d97757] leading-tight">
                <BadgeCheck className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                {/* En celular se acorta para que entre en una sola línea */}
                <span className="sm:hidden">Certificado por Anthropic</span>
                <span className="hidden sm:inline">
                  Instructor certificado por Anthropic
                </span>
              </p>
            </div>
          </div>

          {/* CTAs del hero */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary-400 px-7 py-3.5 text-lg font-extrabold text-[#171717] shadow-lg shadow-primary-500/25 transition-colors hover:bg-primary-300"
            >
              ¡Quiero mi cupo! · {PROMO_PRICE_PEN}
              <ArrowRight className="h-5 w-5" />
            </Link>
            <a
              href={PAGO_2_PARTES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#3d3d3d] bg-[#1e1e1e] px-6 py-3.5 font-semibold text-white/85 transition-colors hover:border-primary-400/60 hover:text-primary-400"
            >
              Pagar en 2 partes · {CUOTAS}
            </a>
          </div>
          <p className="mt-3 mb-4 text-sm text-white/50">{CHECKOUT_NOTE}</p>
          <BrochureDownload className="mb-10 items-center gap-2 text-sm font-semibold text-white/70 underline decoration-white/30 underline-offset-4 hover:text-white" />

          {/* Datos clave: misma grilla que la portada del brochure */}
          <div className="mx-auto mb-3 grid max-w-3xl grid-cols-3 gap-3 text-left">
            {[
              { value: "8", label: "clases en vivo y grabadas" },
              { value: "16h", label: "de práctica guiada" },
              { value: "5", label: "entregables propios" },
            ].map((s) => (
              <div key={s.label} className={`${brandCard} p-4 sm:p-5`}>
                <p className="text-3xl sm:text-4xl font-bold text-white">
                  {s.value}
                </p>
                <p className="mt-1 text-sm text-[#b5b5b5]">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="mx-auto mb-6 grid max-w-3xl grid-cols-1 gap-3 text-left sm:grid-cols-3">
            {[
              { label: "Inicio", value: `Martes ${FECHA_INICIO}` },
              { label: "Horario", value: "Mar y jue · 8 a 10 p.m. (Perú)" },
              { label: "Modalidad", value: "100% en vivo y online" },
            ].map((s) => (
              <div key={s.label} className={`${brandCard} p-4 sm:p-5`}>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                  {s.label}
                </p>
                <p className="mt-1.5 font-bold text-white">{s.value}</p>
              </div>
            ))}
          </div>

          {/* Tarjeta promo de Navidad */}
          <div className={`${promoCard} mx-auto mb-12 max-w-3xl p-6 sm:p-8 text-left`}>
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/[0.04] blur-3xl"
            />
            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="inline-flex rounded-md bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#171717]">
                  {PROMO_LABEL}
                </span>
                <p className="mt-4 text-lg font-bold text-white">
                  Este año, regálate Claude.
                </p>
                <p className="mt-2 text-sm text-[#b5b5b5]">
                  Separa tu cupo hoy y empieza el {FECHA_INICIO}.
                  <br />
                  Paga en 2 partes: {CUOTAS}, la segunda hasta el día de
                  inicio · {CUPOS} cupos
                </p>
              </div>
              <div className="shrink-0 sm:text-right">
                <p className="text-sm text-[#b5b5b5]">
                  Antes <span className="line-through">{REGULAR_PRICE_PEN}</span>
                </p>
                <p className="text-5xl sm:text-6xl font-bold text-primary-400 drop-shadow-[0_0_24px_rgba(236,176,51,0.3)]">
                  {PROMO_PRICE_PEN}
                </p>
              </div>
            </div>
          </div>

          <TerminalSnippet
            title="claude — chat"
            command="tú"
            prompt="Analiza el Excel de ventas y arma un dashboard"
            result="Dashboard listo · 3 hallazgos clave detectados"
          />
        </div>

        {/* Certificación de Anthropic + Claude Partner Network */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="relative overflow-hidden rounded-2xl border border-[#d97757]/30 bg-[#1e1e1e] p-6 sm:p-10">
            {/* Resplandor del color de Claude detrás de la chispa */}
            <div
              aria-hidden
              className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#d97757]/20 blur-[90px]"
            />
            <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-10">
              <Image
                src={claudeSpark}
                alt=""
                aria-hidden
                width={112}
                height={112}
                className="h-20 w-20 shrink-0 drop-shadow-[0_0_28px_rgba(217,119,87,0.45)] motion-safe:animate-[spin_40s_linear_infinite] sm:h-28 sm:w-28"
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#d97757]">
                  Certificación oficial
                </p>
                <h2 className="mt-1.5 text-2xl md:text-3xl font-extrabold tracking-tight leading-tight text-white">
                  Aprendes con alguien{" "}
                  <span className="text-[#d97757]">
                    certificado por Anthropic
                  </span>
                </h2>
                <p className="mt-3 max-w-2xl text-base text-[#b5b5b5]">
                  Tengo la certificación{" "}
                  <strong className="text-white">
                    Claude Certified Associate – Foundations
                  </strong>
                  , y Coding Latam es parte del Claude Partner Network. En clase
                  te enseño lo mismo que uso todos los días.
                </p>
              </div>
            </div>

            {/* Emisor + verificación */}
            <div className="relative mt-8 flex flex-col gap-4 border-t border-[#3d3d3d] pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xs uppercase tracking-[0.15em] text-white/50">
                  Emitida por
                </span>
                <Image
                  src={anthropicWordmark}
                  alt="Anthropic"
                  width={160}
                  height={18}
                  className="h-3.5 w-auto sm:h-4"
                />
              </div>
              <a
                href={CERTIFICACION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#d97757] transition-colors hover:text-[#e8977c]"
              >
                Verificar en Credly
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
          <p className="mt-3 text-center text-xs xl:text-[11px] text-white/40">
            Claude y Claude Partner Network son marcas de Anthropic. Coding
            Latam (Innodesign E.I.R.L.) es un programa independiente.
          </p>
        </div>

        {/* ¿Te pasa esto? — bloque claro para cortar el fondo oscuro */}
        <div className="max-w-4xl mx-auto mb-20 rounded-3xl bg-[#f6f1e7] px-6 py-10 text-[#171717] sm:px-10 sm:py-12">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#171717]/50">
            ¿Te pasa esto?
          </p>
          <h2 className="mt-3 text-[1.9rem] leading-tight md:text-[2.6rem] font-extrabold tracking-tight">
            Todavía haces a mano{" "}
            <span className="text-primary-700">
              lo que Claude podría hacer por ti
            </span>
          </h2>
          <ul className="mt-8 space-y-3">
            {dolores.map((d) => (
              <li
                key={d}
                className="rounded-xl border border-black/10 bg-white px-5 py-4 text-base text-[#3d3d3d] shadow-[0_8px_24px_-18px_rgba(0,0,0,0.5)]"
              >
                {d}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-lg font-semibold">
            En 4 semanas pasas de eso a tener{" "}
            <span className="bg-primary-400/50 px-1">
              tu propio sistema de trabajo con Claude
            </span>
            , hecho por ti y sobre tus propios casos.
          </p>
        </div>

        {/* Para quién es + herramientas */}
        <div className="max-w-4xl mx-auto mb-20">
          <SectionTitle eyebrow="Para quién es">
            Para quien quiere que la IA{" "}
            <span className="text-primary-400">trabaje para él</span>, no al
            revés
          </SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {audiencia.map((a) => (
              <div key={a.title} className={`${brandCard} p-6`}>
                <h3 className="text-lg font-bold text-white mb-2">{a.title}</h3>
                <p className="text-base md:text-sm text-[#b5b5b5]">{a.text}</p>
              </div>
            ))}
          </div>

          {/* No es para ti si */}
          <div className="mt-4 rounded-2xl border border-dashed border-[#3d3d3d] p-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">
              No es para ti si…
            </p>
            <ul className="mt-3 space-y-2 text-base md:text-sm text-[#b5b5b5]">
              <li className="flex items-start gap-2">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-white/40" />
                Quieres aprender a programar. Aquí usamos Claude para trabajar,
                no para escribir código.
              </li>
              <li className="flex items-start gap-2">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-white/40" />
                Buscas teoría sobre IA. Cada clase es práctica y termina con
                algo tuyo funcionando.
              </li>
            </ul>
          </div>

          <div className="mt-12">
            <Eyebrow>Herramientas que vas a usar</Eyebrow>
            <div className="mt-4 flex flex-wrap gap-2">
              {herramientas.map((h) => (
                <span
                  key={h}
                  className="rounded-full border border-[#3d3d3d] px-3.5 py-1.5 text-sm text-[#b5b5b5]"
                >
                  {h}
                </span>
              ))}
            </div>
            <p className="mt-4 text-base md:text-sm text-[#b5b5b5]">
              Todo gira alrededor de Claude, con una sola cuenta Pro. Claude
              Duet funciona en la web, el celular y Mac.
            </p>
          </div>
        </div>

        {/* Lo que te llevas */}
        <div className="max-w-4xl mx-auto mb-20">
          <SectionTitle eyebrow="Lo que te llevas">
            Terminas con <span className="text-primary-400">5 cosas</span>{" "}
            funcionando
          </SectionTitle>
          <div className="space-y-4">
            {entregables.map((e) => (
              <div
                key={e.n}
                className={`${brandCard} flex items-start gap-5 p-6 transition-colors duration-300 hover:border-white/30`}
              >
                <span className="text-2xl font-bold text-white/30">{e.n}</span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                    {e.tag}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-white">{e.title}</h3>
                  <p className="mt-1 text-base md:text-sm text-[#b5b5b5]">{e.text}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-base text-white/85">
            Todo hecho por ti, sobre tus propios casos y{" "}
            <span className="text-primary-400">sin escribir código</span>.
          </p>
        </div>

        {/* Testimonios Section */}
        {testimonials.length > 0 && (
          <div className="relative mb-20">
            {/* Atmospheric glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 h-72 w-[80%] max-w-4xl rounded-full bg-white/[0.04] blur-[100px]"
            />

            <div className="relative max-w-4xl mx-auto text-center mb-12 px-4">
              {/* Oversized quote watermark */}
              <span
                aria-hidden
                className="pointer-events-none absolute -top-16 left-0 select-none font-bold leading-none text-white/[0.05] text-[10rem] sm:text-[13rem]"
              >
                &ldquo;
              </span>
              <Eyebrow>Testimonios</Eyebrow>
              <h2 className="relative text-[1.7rem] leading-tight md:text-4xl font-bold text-white mt-3 mb-4">
                Lo que dicen nuestros{" "}
                <span className="text-primary-400">alumnos</span>
              </h2>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0a66c2]/30 bg-[#0a66c2]/10 px-3.5 py-1.5">
                <LinkedInIcon className="h-3.5 w-3.5 text-[#0a66c2]" />
                <span className="text-xs font-medium text-[#b5b5b5]">
                  Ellos ya llevaron un curso con nosotros
                </span>
              </span>
            </div>

            {/* Video testimonial — opinión de alumnos en YouTube */}
            <div className="relative max-w-3xl mx-auto mb-12 px-4">
              <figure className="group/video relative overflow-hidden rounded-xl border border-[#3d3d3d] bg-[#1e1e1e] transition-all duration-300 hover:border-white/30 hover:shadow-[0_16px_50px_-12px_rgba(0,0,0,0.6)]">
                <div className="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-white/40 via-white/10 to-transparent" />
                <figcaption className="flex items-center gap-2 border-b border-[#3d3d3d] bg-black/40 px-4 py-2.5">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  </span>
                  <span className="ml-1 truncate text-xs text-white/50">
                    opiniones-alumnos.mp4
                  </span>
                  <Video className="ml-auto h-3.5 w-3.5 text-white/40 transition-colors duration-300 group-hover/video:text-white/80" />
                </figcaption>
                <div className="relative aspect-video w-full bg-black">
                  <iframe
                    src="https://www.youtube.com/embed/9HbxKQGKzhM"
                    title="Lo que opinan nuestros alumnos del curso de Claude"
                    className="absolute inset-0 h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </figure>
            </div>

            {/* Full-bleed infinite marquee. Pausa en hover para leer/interactuar. */}
            <div
              className="group relative overflow-hidden rounded-xl"
              style={{
                maskImage:
                  "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
              }}
            >
              <div className="flex w-max gap-6 py-3 animate-testimonial-marquee group-hover:[animation-play-state:paused]">
                {[...testimonials, ...testimonials].map((t, i) => {
                  const isClone = i >= testimonials.length;
                  const n = (i % testimonials.length) + 1;
                  return (
                    <figure
                      key={i}
                      aria-hidden={isClone}
                      className="group/card relative flex w-[86vw] max-w-[460px] shrink-0 flex-col overflow-hidden rounded-xl border border-[#3d3d3d] bg-[#1e1e1e] transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:shadow-[0_16px_50px_-12px_rgba(0,0,0,0.6)]"
                    >
                      <div className="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-white/40 via-white/10 to-transparent" />
                      <figcaption className="flex items-center gap-2 border-b border-[#3d3d3d] bg-black/40 px-4 py-2.5">
                        <span className="flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                        </span>
                        <span className="ml-1 truncate text-xs text-white/50">
                          testimonio-0{n}.md
                        </span>
                        <LinkedInIcon className="ml-auto h-3.5 w-3.5 text-[#0a66c2]/70 transition-colors duration-300 group-hover/card:text-[#0a66c2]" />
                      </figcaption>
                      <a
                        href={t.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={isClone ? -1 : undefined}
                        aria-label={`Ver testimonio de alumno en LinkedIn ${n}`}
                      >
                        <Image
                          src={t.image}
                          alt={`Testimonio de alumno en LinkedIn ${n}`}
                          width={460}
                          height={t.height}
                          className="block h-auto w-full bg-[#f3f2ef]"
                          loading="lazy"
                        />
                      </a>
                    </figure>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Temario */}
        <div className="max-w-4xl mx-auto mb-20">
          <SectionTitle eyebrow="Temario · 8 sesiones de 2 horas">
            Cada clase suma <span className="text-primary-400">una pieza</span>
          </SectionTitle>

          {[
            { label: "Semanas 1 y 2", title: "De tu primer chat a tu asistente", from: 0 },
            { label: "Semanas 3 y 4", title: "Diseña, delega y construye", from: 4 },
          ].map((block) => (
            <div key={block.label} className="mb-8">
              <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/50 shrink-0">
                  {block.label}
                </span>
                <span className="text-sm font-bold text-white/80">
                  {block.title}
                </span>
                <span className="hidden h-px flex-grow bg-[#3d3d3d] sm:block" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sesiones.slice(block.from, block.from + 4).map((s) => (
                  <div
                    key={s.n}
                    className={`${s.n === 8 ? promoCard : brandCard} flex flex-col p-6`}
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                        Sesión {String(s.n).padStart(2, "0")}
                      </span>
                      <span className="text-xs text-[#b5b5b5]">{s.day}</span>
                    </div>
                    <h3 className="text-lg font-bold leading-snug text-white mb-3">
                      {s.title}
                    </h3>
                    <ul className="mb-4 space-y-1.5 text-base md:text-sm text-[#b5b5b5]">
                      {s.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-white/40">›</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-auto border-t border-[#3d3d3d] pt-3 text-base md:text-sm text-[#b5b5b5]">
                      Sales con ›{" "}
                      <span className="font-semibold text-white">{s.outcome}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="flex items-start gap-3 rounded-xl border border-[#3d3d3d] bg-white/[0.03] p-4">
            <CalendarDays className="h-5 w-5 text-white/60 shrink-0 mt-0.5" />
            <p className="text-base md:text-sm text-[#b5b5b5]">
              Todas las clases son en vivo, de 8:00 a 10:00 p.m. (hora Perú),
              y{" "}
              <strong className="text-white">
                quedan grabadas con acceso ilimitado
              </strong>
              . Fechas: {FECHAS_SESIONES}.
            </p>
          </div>
        </div>

        {/* Qué incluye */}
        <div className="max-w-4xl mx-auto mb-20">
          <SectionTitle eyebrow="Qué incluye">
            Todo lo que recibes{" "}
            <span className="text-primary-400">al inscribirte</span>
          </SectionTitle>
          <div className={`${brandCard} px-6 py-2 sm:px-8`}>
            <ul>
              {inclusions.map((inc, i) => (
                <li
                  key={inc.title}
                  className={`flex items-start gap-4 py-5 ${i < inclusions.length - 1 ? "border-b border-[#3d3d3d]" : ""}`}
                >
                  <Check className="h-5 w-5 shrink-0 text-white/60 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-white">{inc.title}</h3>
                    <p className="mt-1 text-base md:text-sm text-[#b5b5b5]">
                      {inc.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Bono para todos los inscritos */}
          <div className="relative mt-5 overflow-hidden rounded-2xl bg-[#f6f1e7] p-6 text-[#171717] sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-[#171717] px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-white">
                  <Gift className="h-3.5 w-3.5" />
                  De regalo
                </span>
                <h3 className="mt-4 text-2xl font-extrabold tracking-tight">
                  Taller grabado{" "}
                  <span className="text-primary-700">
                    “{BONO_TITULO}”
                  </span>
                </h3>
                <p className="mt-2 max-w-md text-base text-[#3d3d3d]">
                  Para todos los inscritos, para verlo a tu ritmo.
                </p>
              </div>
              <div className="shrink-0 sm:text-right">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#3d3d3d]">
                  Valorizado en
                </p>
                <p className="text-5xl font-extrabold text-[#171717]/40 line-through decoration-primary-600 decoration-4">
                  {BONO_VALOR}
                </p>
                <p className="mt-1 text-lg font-extrabold text-primary-700">
                  Gratis con tu inscripción
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Cómo aprendes + qué necesitas */}
        <div className="max-w-4xl mx-auto mb-20">
          <SectionTitle eyebrow="Cómo aprendes">
            Haciendo, <span className="text-primary-400">no mirando</span>
          </SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {metodologia.map((m) => (
              <div key={m.title} className={`${brandCard} p-6`}>
                <h3 className="text-lg font-bold text-white mb-2">{m.title}</h3>
                <p className="text-base md:text-sm text-[#b5b5b5]">{m.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 mb-4">
            <Eyebrow>Qué necesitas</Eyebrow>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className={`${promoCard} p-6`}>
              <h3 className="text-lg font-bold text-white mb-2">
                Cuenta Claude Pro
              </h3>
              <p className="text-base md:text-sm text-[#b5b5b5]">
                US$20 al mes, a cargo del alumno y no incluida en la
                inscripción. Es el plan que incluye Claude Design, Cowork,
                Claude Code y Claude Duet. Basta con tenerla activa durante el programa.
              </p>
            </div>
            <div className={`${promoCard} p-6`}>
              <h3 className="text-lg font-bold text-white mb-2">
                Computadora y conexión
              </h3>
              <p className="text-base md:text-sm text-[#b5b5b5]">
                Una computadora con macOS o Windows y buena conexión a
                internet.{" "}
                <strong className="text-white">
                  No necesitas saber programar
                </strong>{" "}
                ni experiencia previa con IA.
              </p>
            </div>
          </div>
        </div>

        {/* Instructor */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="mb-8">
            <Eyebrow>Quién te guía</Eyebrow>
            <div className="mt-4 flex items-center gap-5">
              <Image
                src={angeloCertificadoImage}
                alt="Angelo Leva"
                width={80}
                height={80}
                className="h-16 w-16 sm:h-20 sm:w-20 rounded-full object-cover border border-[#3d3d3d] shrink-0"
              />
              <div>
                <h2 className="text-3xl md:text-5xl font-bold text-white">
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-transparent underline-offset-8 transition-colors hover:decoration-white/60"
                  >
                    Angelo Leva
                  </a>
                </h2>
                <p className="mt-1 text-sm text-white/60">
                  Claude Certified Associate · Senior Software Engineer en
                  Tranzact
                </p>
              </div>
            </div>
          </div>
          <div className={`${brandCard} p-6 sm:p-8 space-y-4`}>
            <p className="text-lg leading-relaxed text-white/90">
              Ayudo a personas, equipos y empresas a usar la IA de verdad: con
              práctica, no con teoría, para que Claude se convierta en horas
              ahorradas y no en un experimento más.
            </p>
            <p className="text-base text-[#b5b5b5]">
              Estoy certificado por Anthropic como Claude Certified Associate.
              Con Coding Latam formé a más de 500 personas en Latinoamérica y
              dicté programas in-company para organizaciones como Enotria y
              Coinrefri. También lidero GDG Tacna, la comunidad de
              desarrolladores del sur del Perú.
            </p>
            <p className="text-base text-[#b5b5b5]">
              Soy ingeniero de software desde 2016. En Tranzact fui pionero en
              integrar IA al flujo de desarrollo: construí servidores MCP
              propios y flujos de Figma a código. Pero este curso no es
              técnico:{" "}
              <strong className="text-white">
                te enseño exactamente lo que uso todos los días, sin que
                tengas que programar.
              </strong>
            </p>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { value: "+500", text: "personas formadas en IA" },
              {
                value: "+20",
                text: "empresas con graduados, como Crehana, Culqi y Softtek",
              },
              {
                value: "Partner",
                text: "Coding Latam es miembro del Claude Partner Network",
              },
            ].map((s) => (
              <div key={s.value} className={`${brandCard} p-5`}>
                <p
                  className={`font-bold text-white ${s.value === "Partner" ? "text-base uppercase tracking-[0.2em] mt-1.5 mb-2" : "text-3xl"}`}
                >
                  {s.value}
                </p>
                <p className="mt-1 text-sm text-[#b5b5b5]">{s.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Inversión: precio + pago en 2 partes + detalles */}
        <div id="inversion" className="max-w-4xl mx-auto mb-20 scroll-mt-24">
          <SectionTitle eyebrow="Inversión">
            Precio de <span className="text-primary-400">Navidad</span>
          </SectionTitle>

          {/* Precio promo */}
          <div className={`${promoCard} p-7 sm:p-8`}>
            <Sparkle className="right-4 top-4 h-5 w-5" />
            <Sparkle className="right-9 top-10 h-2.5 w-2.5 opacity-70" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:items-center">
              <div className="relative">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -left-10 -top-10 h-40 w-56 rounded-full bg-white/[0.04] blur-3xl"
                />
                <span className="relative text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                  {PROMO_LABEL} · {DESCUENTO}
                </span>
                <p className="relative mt-3 text-[#b5b5b5]">
                  Antes <span className="line-through">{REGULAR_PRICE_PEN}</span>
                </p>
                <p className="relative text-6xl sm:text-7xl font-bold leading-none text-primary-400 drop-shadow-[0_0_24px_rgba(236,176,51,0.3)]">
                  {PROMO_PRICE_PEN}
                </p>
                <p className="relative mt-3 text-xs text-white/50">
                  Soles peruanos (PEN), por persona
                </p>
              </div>
              <div className="md:pr-8">
                <p className="text-white/85">
                  8 clases en vivo, grabaciones con acceso ilimitado,
                  certificación y grupo privado con el instructor.
                </p>
                <p className="mt-3 text-sm text-[#b5b5b5]">
                  No es un taller de fin de semana: son{" "}
                  <strong className="text-white">
                    4 semanas y 16 horas en vivo
                  </strong>
                  , menos de S/ 25 por hora de clase.
                </p>
                <Link
                  href={CHECKOUT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary-400 px-6 py-3 font-extrabold text-[#171717] shadow-lg shadow-primary-500/25 transition-colors hover:bg-primary-300"
                >
                  ¡Quiero mi cupo!
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <p className="mt-4 rounded-lg border border-dashed border-[#3d3d3d] px-4 py-3 text-sm text-[#b5b5b5]">
                  Precio de fiestas, válido hasta agotar los{" "}
                  <strong className="text-white">{CUPOS} cupos</strong>.
                </p>
              </div>
            </div>
          </div>

          {/* Pago en 2 partes */}
          <div className={`${promoCard} mt-5 p-7 sm:p-8`}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                  Pago en 2 partes
                </span>
                <p className="mt-2 text-3xl font-bold text-white">{CUOTAS}</p>
              </div>
              <p className="text-sm text-[#b5b5b5] sm:max-w-xs sm:text-right">
                Mismo precio de {PROMO_PRICE_PEN}, sin recargo. Pagas la
                segunda parte hasta el día de inicio.
              </p>
            </div>
            <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                {
                  title: `Hoy · ${CUOTA_PEN}`,
                  text: "Separas tu cupo y te sumamos al grupo.",
                },
                {
                  title: `Hasta el ${FECHA_INICIO_CORTA} · ${CUOTA_PEN}`,
                  text: "Completas tu pago el día de inicio del curso.",
                },
              ].map((step, i) => (
                <li
                  key={step.title}
                  className="flex items-start gap-3 rounded-xl border border-[#3d3d3d] bg-[#171717] p-4"
                >
                  <StepNumber n={i + 1} />
                  <div>
                    <p className="font-bold text-white">{step.title}</p>
                    <p className="mt-1 text-sm text-[#b5b5b5]">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Detalles del programa */}
          <div className={`${brandCard} mt-5 px-7 py-2 sm:px-8`}>
            <dl className="text-sm">
              {[
                ["Inicio", `Martes ${FECHA_INICIO} de ${ANIO}`],
                ["Fin", `Jueves ${FECHA_FIN}`],
                ["Horario", "Martes y jueves · 8 a 10 p.m. (Perú)"],
                ["Grupo", `${CUPOS} personas`],
              ].map(([k, v], i, arr) => (
                <div
                  key={k}
                  className={`flex items-baseline justify-between gap-4 py-3.5 ${i < arr.length - 1 ? "border-b border-[#3d3d3d]" : ""}`}
                >
                  <dt className="text-[#b5b5b5] shrink-0">{k}</dt>
                  <dd className="text-right font-bold text-white">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Métodos de pago: Hotmart y, para Perú, Yape/Plin/transferencia */}
        <div className="max-w-4xl mx-auto">
          <SectionTitle eyebrow="Métodos de pago">
            Asegura tu cupo <span className="text-primary-400">hoy</span>
          </SectionTitle>

          {/* Hotmart: tarjeta, cuotas y métodos locales */}
          <div className={`${promoCard} p-6 sm:p-8 text-center`}>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">
              Desde cualquier país
            </p>
            <h3 className="mt-2 text-xl sm:text-2xl font-bold text-white">
              Paga con tarjeta en Hotmart
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-base md:text-sm text-[#b5b5b5]">
              Inscríbete al instante con tarjeta de crédito o débito, en cuotas
              o con los métodos locales de tu país. Recibes la confirmación en
              tu correo.
            </p>
            <Link
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative mt-6 inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-primary-400 hover:bg-primary-300 px-8 py-4 text-lg sm:text-xl font-bold text-[#171717] shadow-lg shadow-primary-500/25 transition-transform duration-200 hover:scale-[1.02] cursor-pointer"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-[120%] skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[120%]" />
              <CheckCircle2 className="h-6 w-6" />
              ¡Quiero mi cupo! · {PROMO_PRICE_PEN}
              <ArrowRight className="h-6 w-6 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <p className="mt-3 text-sm text-white/50">{CHECKOUT_NOTE}</p>
          </div>

          {/* Perú: Yape, Plin o transferencia, confirmados por WhatsApp */}
          <div className="mt-10 mb-5 flex items-center justify-center gap-2 text-center">
            <PEFlag />
            <h3 className="text-xl font-bold text-white">
              ¿Estás en Perú? Paga con Yape, Plin o transferencia
            </h3>
          </div>

          <div className={`${brandCard} p-6 sm:p-8`}>
            <ol className="space-y-5 text-base md:text-sm text-[#b5b5b5]">
              <li className="flex items-start gap-4">
                <StepNumber n={1} />
                <p>
                  <strong className="text-white">Paga {PROMO_PRICE_PEN}</strong>{" "}
                  (o la primera parte de {CUOTA_PEN}) por Yape, Plin o
                  transferencia bancaria.
                </p>
              </li>
              <li className="flex items-start gap-4">
                <StepNumber n={2} />
                <p>
                  <strong className="text-white">Envía tu comprobante</strong>{" "}
                  por WhatsApp con tu nombre y correo.
                </p>
              </li>
              <li className="flex items-start gap-4">
                <StepNumber n={3} />
                <p>
                  <strong className="text-white">Recibe tu confirmación</strong>{" "}
                  y te sumamos al grupo privado. Si pagaste en 2 partes,
                  completas la segunda hasta el martes {FECHA_INICIO}.
                </p>
              </li>
            </ol>

            <div className="mt-8 flex flex-col items-center gap-3 border-t border-[#3d3d3d] pt-8 text-center">
              <Link
                href={CONTACTO_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg border border-primary-400 px-8 py-4 text-lg font-bold text-primary-400 transition-colors hover:bg-primary-400 hover:text-[#171717] cursor-pointer"
              >
                <CheckCircle2 className="h-6 w-6" />
                Separar mi cupo por WhatsApp
                <ArrowRight className="h-6 w-6 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <a
                href={PAGO_2_PARTES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#3d3d3d] bg-[#171717] px-6 py-3 font-semibold text-white/85 transition-colors hover:border-primary-400/60 hover:text-primary-400"
              >
                Prefiero pagar en 2 partes · {CUOTAS}
                <ArrowRight className="h-4 w-4" />
              </a>
              <p className="text-sm text-white/50">
                Yape · Plin · Transferencia · Mercado Pago · PayPal
              </p>
              <BrochureDownload className="items-center gap-2 text-sm font-semibold text-white/70 underline decoration-white/30 underline-offset-4 hover:text-white" />
            </div>
          </div>

          {/* Transferencia bancaria */}
          <div className={`${brandCard} mt-5 px-6 pt-6 pb-2 sm:px-8`}>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">
              Transferencia bancaria
            </p>
            <dl className="mt-2 text-sm">
              {[
                ["Titular", "INNODESIGN E.I.R.L."],
                ["RUC", "20533158952"],
                ["Banco", "Interbank · Cta. cte. soles"],
                ["Cuenta", "340-3008047314"],
                ["CCI", "003-340-003008047314-70"],
              ].map(([k, v], i, arr) => (
                <div
                  key={k}
                  className={`flex items-baseline justify-between gap-4 py-3 ${i < arr.length - 1 ? "border-b border-[#3d3d3d]" : ""}`}
                >
                  <dt className="text-[#b5b5b5] shrink-0">{k}</dt>
                  <dd className="text-right font-bold text-white">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Yape / Plin con QR */}
          <div className={`${promoCard} mt-5 flex flex-col items-center gap-6 p-6 sm:flex-row sm:items-center sm:p-8`}>
            <div className="shrink-0 rounded-xl bg-white p-3">
              <Image
                src={yapeQR}
                alt="QR de Yape y Plin de Innodesign"
                width={160}
                height={160}
                className="h-40 w-40 object-contain"
              />
            </div>
            <div className="text-center sm:text-left">
              <div className="mb-3 flex items-center justify-center gap-2 sm:justify-start">
                {[
                  { src: yapeImage, alt: "Yape" },
                  { src: plinImage, alt: "Plin" },
                ].map((logo) => (
                  <span
                    key={logo.alt}
                    className="flex h-9 w-14 items-center justify-center rounded-lg bg-white/95"
                  >
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      width={40}
                      height={20}
                      className="h-6 w-auto object-contain"
                    />
                  </span>
                ))}
              </div>
              <h3 className="text-xl font-bold text-white">
                Escanea y asegura tu cupo
              </h3>
              <p className="mt-2 text-base md:text-sm text-[#b5b5b5]">
                Paga con Yape o Plin (titular: Innodesign) y envíanos tu
                comprobante, o escríbenos para confirmar tu inscripción:
              </p>
              <a
                href={CONTACTO_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-2xl font-bold text-white hover:text-white/80"
              >
                {CONTACTO_WHATSAPP}
              </a>
            </div>
          </div>
        </div>

        {/* Preguntas frecuentes */}
        <div className="mt-20 max-w-4xl mx-auto">
          <SectionTitle eyebrow="Preguntas frecuentes">
            Lo que <span className="text-primary-400">siempre me preguntan</span>
          </SectionTitle>
          <div className="border-t border-[#3d3d3d]">
            <FaqItem question="¿Necesito saber programar o de tecnología?">
              <p>
                No. Si sabes explicar una idea por escrito, tienes lo
                necesario. Usamos Claude Code para crear tu web, pero
                conversando con Claude, sin escribir código.
              </p>
            </FaqItem>
            <FaqItem question="¿Tengo que pagar Claude?">
              <p>
                Sí. Necesitas una cuenta Claude Pro (US$20 al mes), que no
                está incluida en la inscripción. Es el plan que incluye Claude
                Design, Cowork, Claude Code y Claude Duet, y basta con tenerla activa
                durante el programa.
              </p>
            </FaqItem>
            <FaqItem question="¿Me sirve si ya uso ChatGPT o Claude?">
              <p>
                Sí. Pasas del chat ocasional a un sistema completo: proyectos,
                skills, diseño, tareas automáticas y tu propia web.
              </p>
            </FaqItem>
            <FaqItem question="¿Y si no puedo conectarme en vivo?">
              <p>
                Todas las clases quedan grabadas con acceso ilimitado, y en el
                grupo privado puedes resolver tus dudas entre clases.
              </p>
            </FaqItem>
            <FaqItem question="Vivo fuera de Perú, ¿a qué hora es?">
              <p>Martes y jueves, del {FECHA_INICIO} al {FECHA_FIN}:</p>
              <ul className="space-y-1">
                {HORARIOS_PAIS.map((h) => (
                  <li key={h.time}>
                    <strong className="text-white">{h.cities}:</strong>{" "}
                    {h.time}
                  </li>
                ))}
              </ul>
            </FaqItem>
            <FaqItem question="¿Cómo pago y cómo me inscribo?">
              <p>
                Con el botón “¡Quiero mi cupo!” pagas en Hotmart con tarjeta, en
                cuotas o con los métodos locales de tu país, y recibes la
                confirmación en tu correo.
              </p>
              <p>
                Si estás en Perú, también puedes pagar con Yape, Plin o
                transferencia y enviarnos tu comprobante por WhatsApp. El pago
                en 2 partes de {CUOTA_PEN} se coordina por WhatsApp.
              </p>
            </FaqItem>
            <FaqItem question="¿Recibo certificado?">
              <p>Sí, al finalizar recibes tu certificación de Coding Latam.</p>
            </FaqItem>
            <FaqItem question="¿Hasta cuándo me puedo inscribir?">
              <p>
                El precio de Navidad de {PROMO_PRICE_PEN} es válido hasta
                agotar los {CUPOS} cupos. El curso empieza el martes{" "}
                {FECHA_INICIO}.
              </p>
            </FaqItem>
          </div>
          <p className="mt-6 text-base text-[#b5b5b5]">
            ¿Otra duda? Escríbeme al{" "}
            <a
              href={CONTACTO_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline decoration-white/40 underline-offset-4 hover:text-white/80"
            >
              {CONTACTO_WHATSAPP}
            </a>
            .
          </p>
        </div>

        {/* CTA final — bloque claro, con el botón como único amarillo */}
        <div className="mt-20 max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl bg-[#f6f1e7] p-8 text-center text-[#171717] md:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#171717]/70">
              {PROMO_LABEL} · {CUPOS} cupos
            </p>
            <h2 className="mt-4 text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Este año,{" "}
              <span className="text-primary-700">
                regálate Claude
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-[#171717]/80">
              4 semanas, 8 clases en vivo y 5 entregables propios, sin saber
              programar. Empezamos el martes {FECHA_INICIO}, {HORARIO_CURSO}.
            </p>

            <Link
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary-400 px-6 py-4 text-lg sm:px-10 sm:py-5 sm:text-xl font-extrabold text-[#171717] shadow-xl transition-transform duration-200 hover:scale-[1.02] cursor-pointer"
            >
              ¡Quiero mi cupo! · {PROMO_PRICE_PEN}
              <ArrowRight className="h-6 w-6 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <p className="mt-4 text-sm text-[#171717]/70">{CHECKOUT_NOTE}</p>
            <p className="mt-2 text-sm text-[#171717]/80">
              o en 2 partes de {CUOTA_PEN} sin recargo:{" "}
              <a
                href={PAGO_2_PARTES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline underline-offset-4"
              >
                separar mi cupo por WhatsApp
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Sidebar de inscripción — solo desktop grande, sigue el scroll */}
      <aside className="hidden xl:block xl:sticky xl:top-24">
        <div className={`${brandCard} p-6`}>
          <TopAccent />

          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#3d3d3d] bg-white/5 px-3 py-1">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap text-white/70">
                Inicia {FECHA_INICIO_CORTA}
              </span>
            </div>
            <span className="shrink-0 rotate-3 rounded-md bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.15em] text-[#171717]">
              {PROMO_LABEL}
            </span>
          </div>

          <p className="text-sm font-bold text-white/85">Claude de 0 a 100</p>

          <div className="mt-4 border-t border-dashed border-white/15 pt-4">
            <div className="flex items-baseline gap-2.5">
              <span className="text-4xl font-bold text-primary-400 drop-shadow-[0_0_24px_rgba(236,176,51,0.3)]">
                {PROMO_PRICE_PEN}
              </span>
              <span className="text-lg text-white/40 line-through">
                {REGULAR_PRICE_PEN}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-full border border-primary-400/30 bg-primary-400/10 px-2.5 py-0.5 text-[11px] font-bold text-primary-400">
                {DESCUENTO}
              </span>
              <span className="text-[10px] uppercase tracking-[0.15em] text-white/40">
                Hasta agotar {CUPOS} cupos
              </span>
            </div>
          </div>
          <p className="text-white/40 text-xs mt-2">
            Precio en soles peruanos (PEN), por persona.
          </p>
          <a
            href={PAGO_2_PARTES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-dashed border-[#3d3d3d] px-3 py-2 text-xs text-[#b5b5b5] transition-colors hover:border-white/40 hover:text-white"
          >
            <span>
              o <strong className="text-white">{CUOTAS}</strong> sin recargo
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-white/50" />
          </a>

          <div className="mt-4 border-t border-white/10 pt-4">
            <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-white/40">
              Martes y jueves — tu hora local
            </p>
            <ul className="space-y-3 text-xs text-white/70">
              {HORARIOS_PAIS.map((h) => (
                <li
                  key={h.time}
                  className="flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-1">
                      {h.flags.map((Flag, i) => (
                        <Flag key={i} className="h-3.5 w-5 rounded-[2px]" />
                      ))}
                    </div>
                    <p className="mt-1">{h.cities}</p>
                  </div>
                  <span className="shrink-0 font-semibold text-white/90">
                    {h.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 border-t border-white/10 pt-4">
            <div className="flex -space-x-3 mb-2.5">
              {avatarsLoading ? (
                [1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-9 w-9 rounded-full border-2 border-[#171717] bg-white/10 animate-pulse"
                  />
                ))
              ) : avatars.length >= 3 ? (
                avatars.map((avatar, i) => (
                  <Image
                    key={i}
                    src={avatar.image}
                    alt={avatar.name}
                    width={36}
                    height={36}
                    className="h-9 w-9 rounded-full border-2 border-[#171717] object-cover"
                  />
                ))
              ) : (
                [
                  { name: "Maria", bg: "ecb033" },
                  { name: "Carlos", bg: "e4911c" },
                  { name: "Ana", bg: "ca6e15" },
                ].map((u) => (
                  <Image
                    key={u.name}
                    src={`https://ui-avatars.com/api/?name=${u.name}&background=${u.bg}&color=fff&size=36`}
                    alt="Usuario"
                    width={36}
                    height={36}
                    className="h-9 w-9 rounded-full border-2 border-[#171717]"
                  />
                ))
              )}
              <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#171717] bg-white">
                <span className="text-[10px] font-bold text-[#171717]">
                  +500
                </span>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-[#b5b5b5]">
              Más de 500 personas ya se formaron en IA con Coding Latam. Sé
              parte de la cohorte que inicia el {FECHA_INICIO}.
            </p>
          </div>

          <Link
            href={CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
            className="group relative mt-5 flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-primary-400 hover:bg-primary-300 px-6 py-4 font-bold text-[#171717] shadow-lg shadow-primary-500/25 transition-transform duration-200 hover:scale-[1.02] cursor-pointer"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-[120%] skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[120%]" />
            ¡Quiero mi cupo!
            <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
          <BrochureDownload display="flex" className="mt-2.5 items-center justify-center gap-2 rounded-lg border border-[#3d3d3d] px-6 py-2.5 text-sm font-semibold text-white/80 transition-colors hover:border-primary-400/60 hover:text-primary-400" />
          <p className="text-center text-white/40 text-[11px] mt-3">
            Pago seguro con Hotmart · Tarjeta, cuotas y métodos locales. En
            Perú, también Yape, Plin o transferencia.
          </p>
          <p className="text-center text-white/40 text-[11px] mt-1">
            Consultas al{" "}
            <a
              href={CONTACTO_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline decoration-white/40 underline-offset-4 hover:text-white/80"
            >
              {CONTACTO_WHATSAPP}
            </a>
          </p>

          <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-xs text-white/70">
            {SIDEBAR_BENEFITS.map((b) => (
              <li key={b} className="flex items-start gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-white/50 shrink-0 mt-0.5" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Barra fija en mobile, mínima: curso, fecha, precio y botón (el
          sidebar con el precio está oculto bajo xl). Fondo sólido (sin
          backdrop-blur): combinado con el navbar fijo, el blur en un
          segundo elemento "fixed" hacía que Safari en iOS renderizara mal
          el navbar al hacer scroll. */}
      <div
        id="mobile-price-bar"
        className="xl:hidden fixed inset-x-0 bottom-0 z-40 border-t border-[#3d3d3d] bg-[#1e1e1e] px-4 py-3"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-white">
              Claude de 0 a 100
            </p>
            <p className="truncate text-xs text-[#b5b5b5]">
              Inicia {FECHA_INICIO_CORTA} ·{" "}
              <strong className="text-primary-400">{PROMO_PRICE_PEN}</strong>{" "}
              <span className="line-through">{REGULAR_PRICE_PEN}</span>
            </p>
          </div>
          <Link
            href={CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex shrink-0 items-center gap-1.5 rounded-lg bg-primary-400 hover:bg-primary-300 px-4 py-3 text-sm font-extrabold text-[#171717] shadow-lg shadow-primary-500/25"
          >
            Quiero mi cupo
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
