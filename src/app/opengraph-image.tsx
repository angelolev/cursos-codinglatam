import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Coding Latam — Capacitación e implementación de IA para empresas";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Imagen por defecto para compartir el sitio (home y páginas sin imagen
// propia, vía DEFAULT_IMAGE en utils/metadata.ts). Repite el mensaje del hero
// del home con sus colores y la tipografía del sitio (Plus Jakarta Sans; en
// .ttf porque next/og no acepta woff2).
export default async function OpengraphImage() {
  const fonts = join(process.cwd(), "src/assets/fonts");
  const [medium, extraBold] = await Promise.all([
    readFile(join(fonts, "PlusJakartaSans-Medium.ttf")),
    readFile(join(fonts, "PlusJakartaSans-ExtraBold.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#171717",
          backgroundImage:
            "radial-gradient(circle at 15% 0%, rgba(236,176,51,0.22), rgba(23,23,23,0) 55%)",
          color: "white",
          fontFamily: "Plus Jakarta Sans",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 24,
            fontWeight: 800,
            letterSpacing: 5,
            textTransform: "uppercase",
            color: "#e4911c",
          }}
        >
          <span style={{ color: "rgba(236,176,51,0.45)" }}>//&nbsp;</span>
          IA aplicada para empresas y equipos
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 76,
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: -2,
          }}
        >
          <span>La IA ya está en tu empresa.</span>
          <span style={{ color: "#ecb033" }}>Falta que trabaje para ella.</span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #3d3d3d",
            paddingTop: 32,
            fontSize: 26,
            fontWeight: 500,
          }}
        >
          <span style={{ color: "rgba(255,255,255,0.75)" }}>
            Capacitación · Agentes a medida · Automatización
          </span>
          <span style={{ display: "flex", fontWeight: 800 }}>
            Coding&nbsp;<span style={{ color: "#ecb033" }}>Latam</span>
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Plus Jakarta Sans",
          data: medium,
          weight: 500,
          style: "normal",
        },
        {
          name: "Plus Jakarta Sans",
          data: extraBold,
          weight: 800,
          style: "normal",
        },
      ],
    }
  );
}
