import type { Metadata } from "next";
import { generatePageMetadata } from "@/utils/metadata";
import {
  FECHA_INICIO,
  FECHA_FIN,
  PROMO_PRICE_PEN,
  REGULAR_PRICE_PEN,
  CUOTA_PEN,
} from "./config";
import { MetaPixel } from "./MetaPixel";
import { ClaudeMascot } from "./ClaudeMascot";

// La imagen para compartir la genera ./opengraph-image.tsx; por convención
// de Next.js reemplaza a la imagen por defecto de generatePageMetadata.
export const metadata: Metadata = {
  ...generatePageMetadata(
    `Claude de 0 a 100 — Promo de Navidad · Inicia el ${FECHA_INICIO}`,
    `De nunca haber usado IA a tener tu propio sistema de trabajo con Claude: correos, documentos, datos, atención a tus clientes, diseño, tu propia web y un agente que trabaja por ti con Claude Duet, sin saber programar. 8 clases en vivo, 16 horas de práctica guiada y 5 entregables propios. Del ${FECHA_INICIO} al ${FECHA_FIN}, martes y jueves de 8:00 a 10:00 PM hora Perú. Precio de Navidad: ${PROMO_PRICE_PEN} (antes ${REGULAR_PRICE_PEN}), también en 2 partes de ${CUOTA_PEN}. Dictado por Angelo Leva, certificado por Anthropic.`,
    "/claude"
  ),
  keywords: [
    "Claude de 0 a 100",
    "curso Claude de 0 a 100",
    "curso de Claude",
    "Claude para no programadores",
    "Claude Design",
    "Claude Cowork",
    "Claude Code",
    "Claude Duet",
    "inteligencia artificial para el trabajo",
    "Anthropic",
    "Coding Latam",
    "Claude Partner Network",
  ],
  alternates: { canonical: "https://codinglatam.dev/claude" },
};

export default function ClaudeDe0a100Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Las vistas previas no cuentan como visitas de los anuncios. */}
      {process.env.VERCEL_ENV !== "preview" && <MetaPixel />}
      {children}
      <ClaudeMascot />
    </>
  );
}
