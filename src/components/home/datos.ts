// Textos de la página de inicio. La oferta sale del brochure corporativo 2027;
// si cambia un formato o una cifra, se edita solo aquí.

// Cifras aproximadas que dio Angelo (diciembre de 2026).
export const PERSONAS_FORMADAS = 1500;
export const CAPACITACIONES = 25;
export const EMPRESAS = 20;

export const CREDLY_URL =
  "https://www.credly.com/badges/e90d057c-84b6-4814-9f23-838bc8071f65";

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
    pregunta: "¿Es remoto o presencial?",
    respuesta:
      "Como prefieras. Las clases son en vivo, por videollamada o en tus oficinas, para equipos de todo el Perú, en horario de oficina o fuera de él.",
  },
  {
    pregunta: "¿Hay que saber programar?",
    respuesta:
      "No para el programa de áreas de negocio: si alguien sabe explicar una tarea por escrito, puede seguir el taller. Solo el programa de Claude Code trabaja con código.",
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
