import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import {
  ANIO,
  FECHA_INICIO,
  PROMO_PRICE_PEN,
  REGULAR_PRICE_PEN,
} from "./config";

export const alt =
  "Claude de 0 a 100 — De nunca haber usado IA a tu propio sistema de trabajo con Claude, sin saber programar.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Imagen para compartir el enlace (WhatsApp, redes). Mismos colores y
// tipografía que la página: fondo #171717, dorado #ecb033 y Plus Jakarta Sans.
// next/og necesita los archivos .ttf (no acepta woff2), por eso viven en
// src/assets/fonts. Fechas y precios salen de ./config.
export default async function OpengraphImage() {
  const assets = join(process.cwd(), "src/assets");
  const [medium, extraBold, spark] = await Promise.all([
    readFile(join(assets, "fonts/PlusJakartaSans-Medium.ttf")),
    readFile(join(assets, "fonts/PlusJakartaSans-ExtraBold.ttf")),
    readFile(join(assets, "claude-spark.png")),
  ]);
  const sparkSrc = `data:image/png;base64,${spark.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px",
          backgroundColor: "#171717",
          backgroundImage:
            "radial-gradient(circle at 15% 0%, rgba(236,176,51,0.22), rgba(23,23,23,0) 55%)",
          color: "white",
          fontFamily: "Plus Jakarta Sans",
        }}
      >
        {/* Etiqueta de la promo + chispa de Claude */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              border: "2px solid #3d3d3d",
              backgroundColor: "rgba(255,255,255,0.05)",
              color: "rgba(255,255,255,0.8)",
              borderRadius: 999,
              padding: "12px 28px",
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: 3,
              textTransform: "uppercase",
            }}
          >
            {`Primer grupo del año · Enero ${ANIO}`}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={sparkSrc} width={88} height={88} alt="" />
        </div>

        {/* Título y promesa */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 120,
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: -4,
            }}
          >
            Claude de&nbsp;<span style={{ color: "#ecb033" }}>0 a 100</span>
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 36,
              fontWeight: 500,
              lineHeight: 1.35,
              color: "#b5b5b5",
              maxWidth: 920,
            }}
          >
            De nunca haber usado IA a tu propio sistema de trabajo con Claude,
            sin saber programar.
          </div>
        </div>

        {/* Fecha, instructor y precio */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "2px solid #3d3d3d",
            paddingTop: 28,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 28, fontWeight: 800 }}>
              {`Inicia el ${FECHA_INICIO} · Mar y jue, 8 a 10 p.m. (Perú)`}
            </span>
            <span
              style={{
                marginTop: 8,
                fontSize: 24,
                fontWeight: 500,
                color: "#d97757",
              }}
            >
              Con Angelo Leva · Certificado por Anthropic
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "baseline" }}>
            <span
              style={{
                fontSize: 28,
                fontWeight: 500,
                color: "rgba(255,255,255,0.45)",
                textDecoration: "line-through",
                marginRight: 16,
              }}
            >
              {REGULAR_PRICE_PEN}
            </span>
            <span style={{ fontSize: 64, fontWeight: 800, color: "#ecb033" }}>
              {PROMO_PRICE_PEN}
            </span>
          </div>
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
