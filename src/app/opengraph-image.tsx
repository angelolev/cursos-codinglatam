import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { CAPACITACIONES, PERSONAS_FORMADAS } from "@/components/home/datos";

export const alt =
  "Coding Latam: capacitación en IA para empresas y profesionales";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CIFRAS = [
  [PERSONAS_FORMADAS, "personas formadas en IA"],
  [CAPACITACIONES, "capacitaciones dictadas"],
] as const;

// Imagen por defecto para compartir el sitio (home y páginas sin imagen
// propia, vía DEFAULT_IMAGE en utils/metadata.ts). Repite el título del inicio
// con sus colores. next/og necesita archivos .ttf.
export default async function OpengraphImage() {
  const fonts = join(process.cwd(), "src/assets/fonts");
  const [medium, extraBold] = await Promise.all([
    readFile(join(fonts, "PlusJakartaSans-Medium.ttf")),
    readFile(join(fonts, "PlusJakartaSans-ExtraBold.ttf")),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#f6f1e7",
        color: "#171717",
        fontFamily: "Plus Jakarta Sans",
        fontWeight: 500,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          height: 100,
          padding: "0 72px",
          backgroundColor: "#171717",
          color: "white",
          fontSize: 28,
        }}
      >
        <span style={{ display: "flex", fontSize: 38, fontWeight: 800 }}>
          Coding&nbsp;<span style={{ color: "#ecb033" }}>Latam</span>
        </span>
        <span>Para empresas y profesionales</span>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          justifyContent: "space-between",
          padding: "60px 72px 52px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 108,
            fontWeight: 800,
            lineHeight: 1.12,
            letterSpacing: -4,
          }}
        >
          <div style={{ display: "flex" }}>Que tu equipo use</div>
          <div style={{ display: "flex", alignItems: "center", marginTop: 10 }}>
            la IA
            <span
              style={{
                backgroundColor: "#ecb033",
                borderRadius: 14,
                padding: "0 22px 8px",
                lineHeight: 1,
                marginLeft: 24,
              }}
            >
              de verdad
            </span>
          </div>
        </div>

        <div style={{ display: "flex", gap: 72 }}>
          {CIFRAS.map(([valor, texto]) => (
            <div
              key={texto}
              style={{ display: "flex", alignItems: "center", fontSize: 28 }}
            >
              <span style={{ fontSize: 56, fontWeight: 800, marginRight: 16 }}>
                {`+${valor.toLocaleString("en-US")}`}
              </span>
              {texto}
            </div>
          ))}
        </div>
      </div>
    </div>,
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
    },
  );
}
