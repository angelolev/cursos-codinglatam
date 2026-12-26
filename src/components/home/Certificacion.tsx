import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import angeloImage from "@/assets/angelo-devfest.jpg";
import anthropicWordmark from "@/assets/anthropic-wordmark.png";
import claudeSpark from "@/assets/claude-spark.png";
import { CAPACITADAS, CREDLY_URL } from "./datos";
import { contenedor, foco } from "./estilos";

// Los logos de Claude y Anthropic, y la mención del Claude Partner Network,
// necesitan el visto bueno de Anthropic antes de publicarse
// (anthropic.com/legal/trademark-guidelines). Mientras no llegue, se ven solo
// en la vista previa. Con el permiso, cambiar esta línea a `true`.
const CON_MARCAS = process.env.VERCEL_ENV !== "production";

const enlaceClaro = `font-bold underline decoration-primary-400 decoration-4 underline-offset-4 ${foco}`;

export function Certificacion() {
  return (
    <section
      id="certificacion"
      className="scroll-mt-16 bg-[#171717] text-white [&_:focus-visible]:outline-white"
    >
      <div className={`${contenedor} py-16 lg:py-28`}>
        <h2 className="max-w-[17ch] text-4xl font-extrabold leading-[1.08] tracking-tight text-balance sm:text-6xl xl:text-7xl">
          Aprende con un instructor{" "}
          <span className="text-primary-400">certificado por Anthropic</span>
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-[22rem_1fr] lg:gap-16 xl:grid-cols-[26rem_1fr]">
          <Image
            src={angeloImage}
            alt="Angelo Leva dando una charla"
            placeholder="blur"
            sizes="(min-width: 1280px) 416px, (min-width: 1024px) 352px, 100vw"
            className="aspect-[4/5] w-full max-w-md rounded-2xl object-cover object-[50%_20%] lg:max-w-none"
          />

          <div className="flex flex-col justify-between gap-10">
            {/* Biografía de /claude, con la cifra al día. */}
            <div className="max-w-[62ch]">
              <h3 className="text-3xl font-extrabold">Angelo Leva</h3>
              <p className="mt-1 text-lg text-white/70">
                Claude Certified Associate · Senior Software Engineer en
                Tranzact
              </p>
              <p className="mt-6 text-xl font-semibold leading-relaxed">
                Ayudo a personas, equipos y empresas a usar la IA de verdad: con
                práctica, no con teoría, para que Claude se convierta en horas
                ahorradas y no en un experimento más.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-white/80">
                Estoy certificado por Anthropic como Claude Certified Associate.
                Con Coding Latam formé a más de 1,500 personas en Latinoamérica
                y dicté programas in-company para organizaciones como Enotria y
                Coinrefri. También lidero GDG Tacna, la comunidad de
                desarrolladores del sur del Perú.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-white/80">
                Soy ingeniero de software desde 2016. En Tranzact fui pionero en
                integrar IA al flujo de desarrollo: construí servidores MCP
                propios y flujos de Figma a código. Te enseño exactamente lo que
                uso todos los días.
              </p>
            </div>

            <div className="flex flex-col gap-7 rounded-2xl bg-white/[0.07] p-6 sm:flex-row sm:items-center sm:p-8">
              {CON_MARCAS && (
                <Image
                  src={claudeSpark}
                  alt="Claude"
                  className="h-20 w-20 shrink-0 sm:h-24 sm:w-24"
                />
              )}
              <div className="min-w-0 flex-1">
                <p className="text-xl font-extrabold leading-snug sm:text-2xl">
                  Claude Certified Associate – Foundations
                </p>
                <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-lg text-white/80">
                  Certificación oficial emitida por
                  {CON_MARCAS ? (
                    <Image
                      src={anthropicWordmark}
                      alt="Anthropic"
                      className="h-4 w-auto"
                    />
                  ) : (
                    " Anthropic"
                  )}
                </p>
                {CON_MARCAS && (
                  <p className="mt-2 text-lg text-white/80">
                    Coding Latam es miembro del Claude Partner Network.
                  </p>
                )}
                <p className="mt-5 text-lg">
                  <a
                    href={CREDLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={enlaceClaro}
                  >
                    Verificar en Credly
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 lg:mt-24">
          <h3 className="text-2xl font-extrabold sm:text-3xl">
            Algunas de las empresas que capacitamos
          </h3>
          <ul className="mt-6 grid grid-cols-1 border-t-2 border-white/30 sm:grid-cols-2 sm:gap-x-12 lg:gap-x-20">
            {CAPACITADAS.map(({ nombre, rubro, href }) => (
              <li key={nombre} className="border-b border-white/20">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center justify-between gap-6 py-5 ${foco}`}
                >
                  <span>
                    <span className="block text-2xl font-extrabold leading-snug decoration-primary-400 decoration-4 underline-offset-4 group-hover:underline">
                      {nombre}
                    </span>
                    <span className="block text-lg text-white/70">{rubro}</span>
                  </span>
                  <ArrowUpRight className="h-7 w-7 shrink-0 text-primary-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
