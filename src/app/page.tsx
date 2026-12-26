import Link from "next/link";
import { ArrowRight, BadgeCheck, CalendarDays } from "lucide-react";
import { getRecentCourseActivity } from "@/utils/progress";
import { auth } from "./auth";
import { generatePageMetadata } from "@/utils/metadata";

import ContinueLearningServerSide from "@/components/ContinueLearningServerSide";
import { ArmaTaller } from "@/components/home/ArmaTaller";
import { Cifras } from "@/components/home/Cifras";
import { Certificacion } from "@/components/home/Certificacion";
import { Modalidad } from "@/components/home/Modalidad";
import { ParaTi } from "@/components/home/ParaTi";
import { Preguntas } from "@/components/home/Preguntas";
import { Proceso } from "@/components/home/Proceso";
import { Programas } from "@/components/home/Programas";
import { Resultados } from "@/components/home/Resultados";
import { Testimonio } from "@/components/home/Testimonio";
import { Titulo } from "@/components/home/Titulo";
import { Trabajo } from "@/components/home/Trabajo";
import { CALENDAR_URL } from "@/components/home/constants";
import {
  boton,
  botonLinea,
  contenedor,
  enlace,
  foco,
} from "@/components/home/estilos";
import "@/components/home/home.css";

// Enable revalidation for better performance (ISR)
export const revalidate = 300; // Revalidate every 5 minutes

export function generateMetadata() {
  return generatePageMetadata(
    "Capacitación en IA para empresas",
    "Capacitación en Claude para áreas de negocio y equipos de desarrollo, con un instructor certificado por Anthropic. Remota o presencial, en todo el Perú.",
    "/",
  );
}

// El inicio habla a empresas que quieren capacitar a su equipo. Es una página
// clara de la misma familia que /lanzalo: papel, tinta y el dorado de la marca
// solo como relleno. Las cifras se dibujan en unidades que se pueden contar:
// un punto es una persona, un bloque es una hora.
// Titulo.tsx muestra un selector de titulares solo en la vista previa.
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
            <a
              href="#certificacion"
              className={`mb-6 inline-flex items-center gap-2 rounded-full bg-[#171717] py-2 pl-3 pr-4 text-base font-bold text-white transition-colors hover:bg-[#3d3d3d] ${foco}`}
            >
              <BadgeCheck className="h-5 w-5 text-primary-400" />
              Instructor certificado por Anthropic
            </a>
            <Titulo comparar={process.env.VERCEL_ENV === "preview"} />
            <p className="mt-6 max-w-[44ch] text-pretty text-xl leading-relaxed text-[#4a4a4a]">
              Capacitación personalizada en Claude para áreas de negocio y
              equipos de desarrollo. En vivo, remota o presencial, en todo el
              Perú.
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
        <Certificacion />
        <Programas />
        <Resultados />
        <Proceso />
        <Modalidad />
        <ArmaTaller />
        <Testimonio />
        <Preguntas />
        <ParaTi />

        <p className={`${contenedor} pb-10 text-sm text-[#4a4a4a]`}>
          Claude y Claude Partner Network son marcas de Anthropic. Coding Latam
          (Innodesign E.I.R.L.) es una empresa independiente. Los logos
          pertenecen a sus dueños.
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
