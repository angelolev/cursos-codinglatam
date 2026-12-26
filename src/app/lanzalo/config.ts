// Datos de "Lánzalo" que cambian con cada edición. Los leen la página, los
// meta tags (layout.tsx) y la imagen para compartir (opengraph-image.tsx).
// Para abrir una fecha o cambiar el precio se edita solo este archivo.
//
// Lo que está en `null` se muestra en la página como "Por confirmar".

export const NOMBRE = "Lánzalo";

// Precio por persona en soles. PRECIO_REGULAR es opcional: si se llena, el
// precio regular sale tachado al lado del vigente.
export const PRECIO = 129;
export const PRECIO_REGULAR: number | null = null;
// Condición del precio vigente, ej. "Precio para los primeros 10 cupos".
export const PRECIO_NOTA: string | null = null;

// Al cambiar de edición se actualizan las dos fechas y DIAS_DEL_MES.
export const FECHAS: string | null = "del 4 al 8 de enero de 2027";
export const FECHA_INICIO: string | null = "lunes 4 de enero";
export const HORARIO: string | null = "8:00 a 10:00 p.m. (hora Perú)";
// El mismo horario en otros países. Si cambia HORARIO, se actualiza también.
export const HORARIO_OTROS_PAISES: string | null =
  "Bogotá y Quito, 8:00 a 10:00 p.m. Ciudad de México, 7:00 a 9:00 p.m. Buenos Aires y Santiago, 10:00 p.m. a 12:00 a.m.";
// Los mismos datos para los dibujos del calendario y el reloj (hora en 24 h).
export const DIAS_DEL_MES: number[] | null = [4, 5, 6, 7, 8];
export const FRANJA: [number, number] | null = [20, 22];
export const CUPOS: number | null = 10;

// Link de pago (Hotmart u otro). Mientras sea null, los botones principales
// abren WhatsApp.
export const CHECKOUT_URL: string | null = null;

// Extras de la inscripción por definir. Lo que se agregue aquí aparece en
// "Qué incluye", ej. "Clases grabadas", "Grupo privado de WhatsApp".
export const EXTRAS: string[] = [];

export const WHATSAPP_NUMERO = "51964225808";
export const WHATSAPP_VISIBLE = "+51 964 225 808";
export const BROCHURE_URL = "/brochures/lanzalo.pdf";

export const POR_CONFIRMAR = "Por confirmar";

// Lo que se coordina por WhatsApp mientras falten datos o link de pago.
export const SE_COORDINA = [
  !FECHAS && "la fecha",
  !HORARIO && "el horario",
  "cómo pagar",
]
  .filter(Boolean)
  .join(", ")
  .replace(/, ([^,]*)$/, " y $1");

export const mayuscula = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

export const soles = (monto: number) => `S/ ${monto}`;

export const waLink = (mensaje: string) =>
  `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
