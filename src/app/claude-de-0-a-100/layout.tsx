import type { Metadata } from "next";
import { generatePageMetadata } from "@/utils/metadata";
import { Fira_Code, Plus_Jakarta_Sans } from "next/font/google";
import { MetaPixel } from "./MetaPixel";
import { ClaudeMascot } from "./ClaudeMascot";

// Tipografía de esta landing: sans legible para textos y títulos, y Fira
// Code (la de la marca) solo para detalles de código como la terminal.
const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-landing",
});
const mono = Fira_Code({ subsets: ["latin"], variable: "--font-landing-mono" });

export const metadata: Metadata = {
  ...generatePageMetadata(
    "Claude de 0 a 100 — Promo de Navidad · Inicia el 12 de enero",
    "De nunca haber usado IA a tener tu propio sistema de trabajo con Claude: correos, documentos, datos, atención a tus clientes, diseño, tu propia web y un agente que trabaja por ti con Claude Duet, sin saber programar. 8 clases en vivo, 16 horas de práctica guiada y 5 entregables propios. Del 12 de enero al 4 de febrero de 2027, martes y jueves de 8:00 a 10:00 PM hora Perú. Precio de Navidad: S/ 399 (antes S/ 499), también en 2 partes de S/ 199.50. Dictado por un miembro del Claude Partner Network.",
    "/claude-de-0-a-100",
    "https://codinglatam.dev/claude-de-0-a-100-og.jpg"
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
  alternates: { canonical: "https://codinglatam.dev/claude-de-0-a-100" },
};

export default function ClaudeDe0a100Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  // `contents`: el wrapper no altera el layout del body (flex), solo hace
  // disponibles las variables de las fuentes para la página.
  return (
    <div className={`contents ${sans.variable} ${mono.variable}`}>
      <MetaPixel />
      {children}
      <ClaudeMascot />
    </div>
  );
}
