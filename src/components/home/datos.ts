// Textos de la página de inicio. La oferta sale del brochure corporativo 2027;
// si cambia un formato o una cifra, se edita solo aquí.

export const PERSONAS_FORMADAS = 500;

export interface Programa {
  nombre: string;
  para: string;
  /** Horas en vivo; `null` cuando se mide en meses. */
  horas: number | null;
  meses?: number;
  puntos: string[];
  resultado: string;
}

export const PROGRAMAS: Programa[] = [
  {
    nombre: "Charla ejecutiva",
    para: "Gerencia y jefaturas, hasta 40 personas",
    horas: 2,
    puntos: [
      "Qué puede hacer hoy la IA y qué no",
      "Casos de tu sector",
      "Riesgos, datos y políticas de uso",
    ],
    resultado: "Una hoja de ruta de adopción a 90 días",
  },
  {
    nombre: "Claude para equipos",
    para: "Áreas de negocio, hasta 20 personas por grupo",
    horas: 8,
    puntos: [
      "Redactar, analizar y resumir con Claude",
      "Proyectos con el contexto de cada área",
      "Cowork para tareas de varios pasos",
    ],
    resultado: "Cada persona con su asistente y sus plantillas listas",
  },
  {
    nombre: "Claude Code para TI",
    para: "Desarrollo y sistemas, hasta 20 personas por grupo",
    horas: 18,
    puntos: [
      "Trabajo diario con un agente de código",
      "Especificar antes de pedir: planes y revisiones",
      "Pruebas, documentación y seguridad",
    ],
    resultado: "Un flujo de desarrollo con IA aplicado a un proyecto real",
  },
  {
    nombre: "Acompañamiento",
    para: "Para equipos que ya se capacitaron",
    horas: null,
    meses: 3,
    puntos: [
      "Casos prioritarios por área",
      "Sesiones mensuales de seguimiento",
      "Guía interna de uso responsable",
    ],
    resultado: "El tiempo ahorrado, medido por área",
  },
];

export const PREGUNTAS = [
  {
    pregunta: "¿Qué pasa con la información de la empresa?",
    respuesta:
      "Antes de empezar definimos contigo qué datos nunca se suben a la IA. En el taller, cada persona aprende a revisar lo que entrega Claude antes de usarlo.",
  },
  {
    pregunta: "¿Hay que saber programar?",
    respuesta:
      "No. Si alguien sabe explicar una tarea por escrito, puede seguir el taller. Solo el programa para TI trabaja con código.",
  },
  {
    pregunta: "¿Qué necesita cada persona?",
    respuesta:
      "Una computadora con Windows o macOS, internet y una cuenta de Claude, plan Pro o Team. La empresa la contrata directo con Anthropic y te ayudamos a elegir el plan.",
  },
  {
    pregunta: "¿Es presencial o virtual?",
    respuesta:
      "Como prefieras, para equipos de todo el Perú, en horario de oficina o fuera de él.",
  },
  {
    pregunta: "¿Entregan certificado y factura?",
    respuesta:
      "Sí. Cada participante que completa el programa recibe su certificado, y la factura la emite Innodesign E.I.R.L.",
  },
];
