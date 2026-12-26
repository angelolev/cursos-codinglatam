// Textos de la página de inicio. La oferta sale del brochure corporativo 2027;
// si cambia un formato o una cifra, se edita solo aquí.

// Cifras aproximadas que dio Angelo (diciembre de 2026).
export const PERSONAS_FORMADAS = 1500;
export const CAPACITACIONES = 25;
export const EMPRESAS = 20;

export const CREDLY_URL =
  "https://www.credly.com/badges/e90d057c-84b6-4814-9f23-838bc8071f65";

/** Empresas con capacitaciones dictadas por Coding Latam. */
export const CAPACITADAS: { nombre: string; rubro: string; href: string }[] = [
  {
    nombre: "Enotria",
    rubro: "Gestión de información y documentos",
    href: "https://www.enotria.pe/",
  },
  {
    nombre: "Coinrefri",
    rubro: "Exportación de productos del mar congelados",
    href: "https://www.coinrefri.com/",
  },
  {
    nombre: "FUCSA",
    rubro: "Fundición de acero y hierro para la industria",
    href: "https://fucsa.pe/",
  },
  {
    nombre: "BAIZA Construcciones",
    rubro: "Arquitectura, ingeniería y construcción",
    href: "https://www.linkedin.com/company/baiza-construccioness/",
  },
];

/** Lo que cada área practica en "IA para áreas de negocio". */
export const TAREAS: { area: string; aprenden: string[] }[] = [
  {
    area: "Ventas",
    aprenden: [
      "Armar propuestas con tus precios y tu tono",
      "Resumir reuniones y dejar listos los próximos pasos",
      "Dar seguimiento a cada cliente por correo",
    ],
  },
  {
    area: "RR. HH.",
    aprenden: [
      "Escribir perfiles de puesto y avisos",
      "Preparar la primera semana de quien ingresa",
      "Responder las dudas frecuentes del personal",
    ],
  },
  {
    area: "Administración",
    aprenden: [
      "Preparar informes para gerencia",
      "Comparar cotizaciones de proveedores",
      "Convertir reuniones en acuerdos con responsable",
    ],
  },
  {
    area: "Contabilidad",
    aprenden: [
      "Cruzar facturas con el reporte del sistema",
      "Revisar hojas de Excel largas y encontrar errores",
      "Explicar las variaciones del mes en palabras simples",
    ],
  },
  {
    area: "Operaciones",
    aprenden: [
      "Escribir procedimientos paso a paso",
      "Resumir los reportes de cada turno",
      "Ordenar los pendientes por responsable",
    ],
  },
];

export const PREGUNTAS = [
  {
    pregunta: "¿Puedo inscribirme solo, sin una empresa?",
    respuesta:
      "Sí. Te sumas a un grupo abierto, como Claude de 0 a 100, y aprendes en vivo con otras personas. Si después quieres capacitar a tu equipo, armamos un programa solo para ustedes.",
  },
  {
    pregunta: "¿Es remoto o presencial?",
    respuesta:
      "Los grupos abiertos son en vivo por videollamada. Los programas para empresas pueden ser remotos o en tus oficinas, en todo el Perú, en horario de oficina o fuera de él.",
  },
  {
    pregunta: "¿Hay que saber programar?",
    respuesta:
      "No para Claude de 0 a 100 ni para el programa de áreas de negocio: si sabes explicar una tarea por escrito, puedes seguirlos. Solo Claude Code trabaja con código.",
  },
  {
    pregunta: "¿Qué pasa con la información de la empresa?",
    respuesta:
      "Antes de empezar definimos contigo qué datos nunca se suben a la IA. En el taller, cada persona aprende a revisar lo que entrega Claude antes de usarlo.",
  },
  {
    pregunta: "¿Qué necesita cada persona?",
    respuesta:
      "Una computadora con Windows o macOS, internet y una cuenta de Claude, plan Pro o Team. La empresa la contrata directo con Anthropic y te ayudamos a elegir el plan.",
  },
  {
    pregunta: "¿Entregan certificado y factura?",
    respuesta:
      "Sí. Cada participante que completa el programa recibe su certificado de Coding Latam, y la factura la emite Innodesign E.I.R.L.",
  },
];
