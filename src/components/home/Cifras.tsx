import Image from "next/image";
import Link from "next/link";
import { unstable_cache } from "next/cache";
import { AlVer } from "@/app/lanzalo/AlVer";
import { logos } from "@/components/CompanyLogos";
import { adminDb } from "@/utils/firebaseAdmin";
import { PERSONAS_FORMADAS } from "./datos";
import { contenedor, enlace } from "./estilos";

// Certificados emitidos, contados en la base (se actualiza cada hora). Si la
// consulta falla, la cifra no se muestra.
const contarCertificados = unstable_cache(
  async () => {
    const snapshot = await adminDb.collection("certificates").count().get();
    return snapshot.data().count;
  },
  ["home-certificados"],
  { revalidate: 3600 },
);

// Estos tres vienen sobre un fondo sólido: en silueta serían un rectángulo.
const CON_FONDO = ["GYS", "IPG Mediabrands", "La Positiva"];

function Pista({ oculta = false }: { oculta?: boolean }) {
  return (
    <ul
      aria-hidden={oculta || undefined}
      className="flex shrink-0 items-center gap-14 pr-14"
    >
      {logos.map((logo) => (
        <li key={logo.alt} className="shrink-0">
          <Image
            src={logo.src}
            alt={oculta ? "" : logo.alt}
            width={140}
            height={48}
            className={`h-11 w-auto max-w-[9rem] object-contain ${CON_FONDO.includes(logo.alt) ? "opacity-80 mix-blend-multiply grayscale" : "opacity-75 brightness-0"}`}
          />
        </li>
      ))}
    </ul>
  );
}

export async function Cifras() {
  const certificados = await contarCertificados().catch((error) => {
    console.error("Failed to count certificates:", error);
    return null;
  });

  return (
    <section aria-label="Resultados" className="bg-white">
      <div
        className={`${contenedor} grid grid-cols-1 gap-14 py-20 lg:grid-cols-[1.5fr_1fr] lg:gap-20 lg:py-24`}
      >
        <div>
          <AlVer>
            <div aria-hidden className="hm-puntos hm-barrido" />
          </AlVer>
          <p className="mt-7 flex flex-wrap items-end gap-x-5 gap-y-2">
            <strong className="text-7xl font-extrabold leading-[0.85] tracking-tight sm:text-8xl">
              +{PERSONAS_FORMADAS}
            </strong>
            <span className="text-xl font-bold leading-snug">
              personas formadas en IA.
              <br />
              Cada punto es una.
            </span>
          </p>
        </div>

        <dl className="grid grid-cols-1 content-center gap-9 sm:grid-cols-2 lg:grid-cols-1">
          {certificados ? (
            <div className="flex flex-col-reverse">
              <dt className="mt-2 text-lg">
                certificados emitidos.{" "}
                <Link href="/certificados" className={enlace}>
                  Verifica uno
                </Link>
              </dt>
              <dd className="text-5xl font-extrabold leading-none tracking-tight sm:text-6xl">
                {certificados}
              </dd>
            </div>
          ) : null}
          <div className="flex flex-col-reverse">
            <dt className="mt-2 text-lg">
              empresas donde trabajan las personas que formamos
            </dt>
            <dd className="text-5xl font-extrabold leading-none tracking-tight sm:text-6xl">
              +20
            </dd>
          </div>
        </dl>
      </div>

      <div className="hm-ventana overflow-hidden pb-20 lg:pb-24">
        <div className="hm-pista flex w-max">
          <Pista />
          <Pista oculta />
        </div>
      </div>
    </section>
  );
}
