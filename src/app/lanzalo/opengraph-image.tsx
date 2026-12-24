import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { FECHA_INICIO, NOMBRE, PRECIO, soles } from "./config";

export const alt = `${NOMBRE}: lleva tu idea a internet en 5 días de clases en vivo con Claude.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const DIAS = ["Lun", "Mar", "Mié", "Jue", "Vie"];

// Imagen para compartir el enlace (WhatsApp, redes), con los colores de la
// página. next/og necesita archivos .ttf, por eso se leen de src/assets/fonts.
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
        justifyContent: "space-between",
        padding: "60px 72px",
        backgroundColor: "#f6f1e7",
        color: "#171717",
        fontFamily: "Plus Jakarta Sans",
        fontWeight: 500,
      }}
    >
      <div style={{ display: "flex", fontSize: 30, fontWeight: 800 }}>
        {`${NOMBRE}, programa en vivo con Claude`}
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 84,
          fontWeight: 800,
          lineHeight: 1.12,
          letterSpacing: -3,
        }}
      >
        <div style={{ display: "flex" }}>Lleva tu idea a internet</div>
        <div style={{ display: "flex", alignItems: "center" }}>
          en
          <span
            style={{
              backgroundColor: "#ecb033",
              borderRadius: 12,
              padding: "0 18px",
              margin: "0 20px",
            }}
          >
            5 días
          </span>
          de clases en vivo
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", gap: 12 }}>
          {DIAS.map((d) => (
            <div
              key={d}
              style={{ display: "flex", flexDirection: "column", flex: 1 }}
            >
              <div
                style={{
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: "#ecb033",
                }}
              />
              <div style={{ marginTop: 10, fontSize: 26, fontWeight: 800 }}>
                {d}
              </div>
            </div>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginTop: 28,
            fontSize: 28,
          }}
        >
          <span>
            {FECHA_INICIO
              ? `Inicia el ${FECHA_INICIO} · 2 horas al día`
              : "Con Angelo Leva · 2 horas al día"}
          </span>
          <span style={{ fontSize: 56, fontWeight: 800, lineHeight: 1 }}>
            {soles(PRECIO)}
          </span>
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
