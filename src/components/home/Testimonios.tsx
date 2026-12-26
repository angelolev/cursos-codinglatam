import { AlVer } from "@/app/lanzalo/AlVer";
import { Video } from "./Video";
import { contenedor, enlace, h2, m } from "./estilos";

// Citas textuales de publicaciones de LinkedIn (enlazadas). Todas son de
// alumnos del programa "Claude Code desde cero", abril y mayo de 2026.
const CITAS: {
  texto: string;
  nombre: string;
  cargo: string;
  href: string;
  traducida?: boolean;
}[] = [
  {
    texto:
      "Excelente curso de 6 semanas para aprender a usar Claude Code desde cero. Definitivamente ha sido muy divertido e interesante usar esta herramienta que desde ya la estoy usando en mi trabajo y proyectos personales.",
    nombre: "Luis Fernando Ormachea",
    cargo: "NoSQL Team Lead en Aynitech",
    href: "https://www.linkedin.com/feed/update/urn:li:share:7445646280707604480/",
  },
  {
    texto:
      "Este curso me dio las bases para usar Claude Code de forma profesional, desde la automatización de tareas hasta el desarrollo de proyectos completos.",
    nombre: "Sebastián Berrios Gómez",
    cargo: "Fullstack Developer y organizador de GDG Tacna",
    href: "https://www.linkedin.com/feed/update/urn:li:share:7447303531075764224/",
  },
  {
    texto:
      "Gracias a Coding Latam por todos los aportes, conocimientos y experiencias compartidas que impulsan mi crecimiento profesional y tecnológico.",
    nombre: "Roberto Gutiérrez Camarena",
    cargo: "Director de EdTechLatam",
    href: "https://www.linkedin.com/feed/update/urn:li:share:7465867780463001600/",
  },
  {
    texto:
      "Agradecido con Coding Latam por la enseñanza, la guía y el espacio para seguir aprendiendo durante este proceso.",
    nombre: "José Leonardo Machado Tabraj",
    cargo: "AI & Automation Product Owner",
    href: "https://www.linkedin.com/feed/update/urn:li:share:7446270449925124096/",
    traducida: true,
  },
];

export function Testimonios() {
  return (
    <section id="testimonios" className="scroll-mt-16 bg-white">
      <div className={`${contenedor} py-16 lg:py-28`}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <h2 className={h2}>
              Lo que dicen quienes ya aprendieron con nosotros
            </h2>
            <p className="mt-4 max-w-[40ch] text-lg text-[#4a4a4a]">
              Mira el video con nuestros alumnos o lee lo que publicaron en
              LinkedIn.
            </p>
          </div>
          <Video
            id="9HbxKQGKzhM"
            titulo="Lo que opinan nuestros alumnos del curso de Claude"
          />
        </div>
        <AlVer>
          <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-14">
            {CITAS.map((c, i) => (
              <li key={c.nombre} style={m(i * 0.12)} className="hm-sube">
                <figure className="flex h-full flex-col justify-between gap-7 rounded-2xl bg-[#f6f1e7] p-6 sm:p-8">
                  <blockquote className="text-xl font-bold leading-snug text-pretty sm:text-2xl sm:leading-snug">
                    “{c.texto}”
                  </blockquote>
                  <figcaption className="text-base text-[#4a4a4a]">
                    <strong className="block text-lg text-[#171717]">
                      {c.nombre}
                    </strong>
                    {c.cargo}
                    <span className="mt-2 block">
                      <a
                        href={c.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ver la publicación de ${c.nombre} en LinkedIn`}
                        className={`text-[#171717] ${enlace}`}
                      >
                        Ver en LinkedIn
                      </a>
                      {c.traducida && " (traducido del inglés)"}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </AlVer>
        <p className="mt-6 text-base text-[#4a4a4a]">
          Opiniones sobre el programa “Claude Code desde cero”, 2026.
        </p>
      </div>
    </section>
  );
}
