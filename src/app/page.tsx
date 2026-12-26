import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { getRecentCourseActivity } from "@/utils/progress";
import { auth } from "./auth";
import { generatePageMetadata } from "@/utils/metadata";

import ContinueLearningServerSide from "@/components/ContinueLearningServerSide";
import { ArmaTaller } from "@/components/home/ArmaTaller";
import { Cifras } from "@/components/home/Cifras";
import { Instructor } from "@/components/home/Instructor";
import { ParaTi } from "@/components/home/ParaTi";
import { Preguntas } from "@/components/home/Preguntas";
import { Proceso } from "@/components/home/Proceso";
import { Programas } from "@/components/home/Programas";
import { Resultados } from "@/components/home/Resultados";
import { Trabajo } from "@/components/home/Trabajo";
import { CALENDAR_URL } from "@/components/home/constants";
import {
  boton,
  botonLinea,
  contenedor,
  enlace,
} from "@/components/home/estilos";
import "@/components/home/home.css";

// Enable revalidation for better performance (ISR)
export const revalidate = 300; // Revalidate every 5 minutes

export function generateMetadata() {
  return generatePageMetadata(
    "Capacitación en IA para empresas",
    "Talleres y cursos de Claude para equipos, presenciales o virtuales en todo el Perú. Cada persona practica con su propio trabajo, sin saber programar.",
    "/",
  );
}

// El inicio habla a empresas que quieren capacitar a su equipo. Es una página
// clara de la misma familia que /lanzalo: papel, tinta y el dorado de la marca
// solo como relleno. Las cifras se dibujan en unidades que se pueden contar:
// un punto es una persona, un bloque es una hora.
export default async function Home() {
  try {
    const session = await auth().catch((err) => {
      console.error("Failed to get auth:", err);
      return null;
    });

    // Un estudiante con actividad reciente ve un acceso rápido a sus cursos
    // encima de la landing; el catálogo completo vive en /cursos.
    const recentCourseActivity = session?.user?.email
      ? await getRecentCourseActivity(session.user.email).catch((err) => {
          console.error("Failed to fetch recent course activity:", err);
          return [];
        })
      : [];

    return (
      <main className="hm-inicio w-full flex-grow overflow-x-clip bg-[#f6f1e7] pt-16 text-[#171717] selection:bg-primary-400 selection:text-[#171717]">
        {recentCourseActivity.length > 0 && (
          <div className="bg-[#171717] pt-10">
            <div className={contenedor}>
              <ContinueLearningServerSide
                recentCourses={recentCourseActivity}
              />
            </div>
          </div>
        )}

        <section
          className={`${contenedor} grid grid-cols-1 items-center gap-14 pb-20 pt-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-24 lg:pt-14`}
        >
          <div className="min-w-0">
            <h1 className="text-[2.6rem] font-extrabold leading-[1.1] tracking-tight text-balance sm:text-6xl xl:text-7xl xl:leading-[1.1]">
              Tu equipo aprende IA haciendo{" "}
              <span className="inline-block whitespace-nowrap rounded-md bg-primary-400 px-2 pb-[0.06em] leading-none">
                su trabajo
              </span>
            </h1>
            <p className="mt-6 max-w-[42ch] text-pretty text-xl leading-relaxed text-[#4a4a4a]">
              Talleres y cursos de Claude para empresas de todo el Perú. Cada
              persona practica con sus correos, reportes y documentos, sin saber
              programar.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={CALENDAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={boton}
              >
                <CalendarDays className="h-5 w-5" />
                Agendar una llamada
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <a href="#programas" className={botonLinea}>
                Ver los programas
              </a>
            </div>
            <p className="mt-6 text-base text-[#4a4a4a]">
              ¿Buscas un curso para ti?{" "}
              <a href="#cursos" className={`text-[#171717] ${enlace}`}>
                Mira los próximos grupos
              </a>
            </p>
          </div>

          <div className="mx-auto w-full min-w-0 max-w-xl lg:max-w-none">
            <Trabajo />
          </div>
        </section>

        <Cifras />
        <Resultados />
        <Programas />
        <Proceso />
        <ArmaTaller />
        <Instructor />
        <Preguntas />
        <ParaTi />

        <p className={`${contenedor} pb-10 text-sm text-[#4a4a4a]`}>
          Claude es una marca de Anthropic. Coding Latam (Innodesign E.I.R.L.)
          es una empresa independiente. Los logos pertenecen a sus dueños.
        </p>
      </main>
    );
  } catch (error) {
    console.error("Home page error:", error);
    return (
      <main className="mx-auto w-full max-w-7xl flex-grow px-4 pt-24">
        <div className="mx-auto my-20 max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center">
          <h2 className="text-xl font-bold text-white/90">
            No pudimos cargar la página
          </h2>
          <p className="mt-2 text-sm text-white/60">
            Algo falló de nuestro lado. Vuelve a intentarlo en unos segundos.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex rounded-lg bg-primary-400 px-8 py-4 font-bold text-[#1e1e1e]"
          >
            Reintentar
          </Link>
        </div>
      </main>
    );
  }
}
