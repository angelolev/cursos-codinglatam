// Contenido y enlaces de la landing "Claude de 0 a 100". La fecha y el precio
// de cada cohorte se editan en ./config.ts.
import { CUOTA_PEN, FECHA_INICIO } from "./config";

export const CUPOS = 20;
export const WHATSAPP_VISIBLE = "+51 964 225 808";

const waLink = (mensaje: string) =>
  `https://wa.me/51964225808?text=${encodeURIComponent(mensaje)}`;

export const CUPO_WHATSAPP_URL = waLink(
  `Hola, quiero separar mi cupo en Claude de 0 a 100 (inicia el ${FECHA_INICIO}).`,
);
export const DOS_PARTES_URL = waLink(
  `Hola, quiero separar mi cupo en Claude de 0 a 100 (inicia el ${FECHA_INICIO}) pagando en 2 partes de ${CUOTA_PEN}.`,
);
export const CONSULTA_URL = waLink(
  "Hola, tengo una consulta sobre el curso Claude de 0 a 100.",
);

// Checkout de Hotmart, destino de los botones principales. El precio se fija en
// el panel de Hotmart: "off=816qvirb" es la oferta de S/ 399 y sin ella cobra
// S/ 499. Sin "checkoutMode=10" a propósito: ese checkout personalizado muestra
// el contenido de "Claude para Negocios". MetaPixel.tsx cuenta los clics a
// Hotmart como "InitiateCheckout" y los de WhatsApp como "Contact".
export const CHECKOUT_URL = "https://pay.hotmart.com/T107518538H?off=816qvirb";

export const LINKEDIN_URL = "https://www.linkedin.com/in/angeloleva/";

// A4 para computadora y vertical para celular (hasta 1023px).
export const BROCHURE_URL = "/brochures/claude-de-0-a-100.pdf";
export const BROCHURE_CELULAR_URL = "/brochures/claude-de-0-a-100-celular.pdf";

export const TRANSFERENCIA = [
  ["Titular", "INNODESIGN E.I.R.L."],
  ["RUC", "20533158952"],
  ["Banco", "Interbank · Cta. cte. soles"],
  ["Cuenta", "340-3008047314"],
  ["CCI", "003-340-003008047314-70"],
];

export const DOLORES = [
  "Tus profes te piden trabajos y las empresas te van a pedir IA. Copiar y pegar respuestas no te va a alcanzar.",
  "Pasas horas en correos, informes y Excel que se repiten cada semana, y el día no te alcanza.",
  "En tu negocio lo haces todo tú: vender, responder WhatsApp, armar los posts y sacar las cuentas.",
  "Ya probaste ChatGPT o Claude, pero todavía lo usas como un buscador.",
];

export const ENTREGABLES = [
  {
    n: "01",
    tag: "Proyectos y Skills",
    title: "Un asistente que ya te conoce",
    text: "Trabaja con tus documentos y tu tono: tus apuntes, tus plantillas o tus precios. Te ayuda con tus trabajos, tus correos y las respuestas a tus clientes, listas para copiar en WhatsApp.",
  },
  {
    n: "02",
    tag: "Claude Design",
    title: "Tu marca y tus presentaciones",
    text: "Logo, colores, láminas y piezas para redes, conversando con Claude. Para tu próxima exposición o para tu negocio.",
  },
  {
    n: "03",
    tag: "Cowork",
    title: "Una tarea que se hace sola",
    text: "Le encargas un trabajo completo sobre tus archivos, o un reporte que se arma solo cada semana.",
  },
  {
    n: "04",
    tag: "Claude Code",
    title: "Tu catálogo web con pedidos por WhatsApp",
    text: "Tu propia web, publicada en internet. Tu cliente arma su pedido y te llega a tu WhatsApp con un botón.",
  },
  {
    n: "05",
    tag: "Claude Duet",
    title: "Un agente que trabaja por ti y te avisa",
    text: "Cada mañana revisa tu correo y tu calendario, te cuenta lo importante y te deja el trabajo listo para que solo lo apruebes.",
  },
];

export const HERRAMIENTAS = [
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

export const SESIONES = [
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

export const AUDIENCIA = [
  {
    title: "Estudias",
    text: "De cualquier carrera. Entiendes mejor tus temas, armas tus trabajos y exposiciones, y llegas a tus prácticas con algo que la mayoría todavía no sabe hacer.",
  },
  {
    title: "Trabajas",
    text: "En administración, ventas, salud, derecho, educación o lo que hagas. Recuperas las horas que se te van en informes, correos y Excel.",
  },
  {
    title: "Tienes un negocio",
    text: "Contenido, presentaciones, respuestas a tus clientes y tu propia web, sin contratar a un diseñador ni a un programador.",
  },
];

export const NIVELES = [
  {
    title: "¿Nunca usaste IA?",
    text: "Empezamos desde cero. Si sabes explicar una idea por escrito, ya tienes lo necesario.",
  },
  {
    title: "¿Ya usas ChatGPT o Claude?",
    text: "Pasas de las preguntas sueltas a un sistema completo: proyectos, skills, diseño, tareas automáticas y tu web.",
  },
];
