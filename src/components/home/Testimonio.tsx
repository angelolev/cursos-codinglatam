import { contenedor, enlace } from "./estilos";

// Texto tal como está en la publicación (public/testimonios/testimonio-03.png).
export function Testimonio() {
  return (
    <section aria-label="Testimonio" className="bg-white">
      <figure className={`${contenedor} py-16 lg:py-24`}>
        <blockquote className="max-w-[34ch] text-2xl font-extrabold leading-snug tracking-tight text-balance sm:text-3xl lg:text-4xl">
          “Definitivamente ha sido muy divertido e interesante usar esta
          herramienta que desde ya la estoy usando en mi trabajo”
        </blockquote>
        <figcaption className="mt-5 text-lg text-[#4a4a4a]">
          <strong className="text-[#171717]">Luis Fernando Ormachea</strong>,
          NoSQL Team Lead en Aynitech, sobre el curso de Claude Code.{" "}
          <a
            href="https://www.linkedin.com/feed/update/urn:li:share:7445646280707604480/"
            target="_blank"
            rel="noopener noreferrer"
            className={`text-[#171717] ${enlace}`}
          >
            Leer en LinkedIn
          </a>
        </figcaption>
      </figure>
    </section>
  );
}
