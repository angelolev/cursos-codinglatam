import type { Metadata } from "next";
import { MetaPixel } from "@/app/claude/MetaPixel";
import { generatePageMetadata } from "@/utils/metadata";
import { FECHAS, NOMBRE, PRECIO, mayuscula, soles } from "./config";

// La imagen para compartir la genera ./opengraph-image.tsx.
export const metadata: Metadata = {
  ...generatePageMetadata(
    `${NOMBRE}: de tu idea a un producto publicado en 5 días`,
    `Programa en vivo de lunes a viernes, 2 horas al día.${FECHAS ? ` ${mayuscula(FECHAS)}.` : ""} Construyes con Claude la primera versión de tu idea y la publicas en internet, sin saber programar. ${soles(PRECIO)} por persona.`,
    "/lanzalo",
  ),
  alternates: { canonical: "https://codinglatam.dev/lanzalo" },
};

export default function LanzaloLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <MetaPixel contentName={NOMBRE} value={PRECIO} />
      {children}
    </>
  );
}
