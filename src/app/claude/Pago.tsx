import Image from "next/image";
import { ArrowRight, Plus } from "lucide-react";
import { PEFlag, WhatsAppIcon } from "@/components/claude-brochure/primitives";
import {
  boton,
  botonLinea,
  contenedor,
  enlace,
  foco,
  h2,
} from "@/components/home/estilos";
import plinImage from "@/assets/plin.svg";
import yapeImage from "@/assets/yape.svg";
import yapeQR from "@/assets/yape-qr.jpeg";
import {
  CUOTA_PEN,
  FECHA_INICIO,
  PROMO_PRICE_PEN,
  REGULAR_PRICE_PEN,
} from "./config";
import {
  CHECKOUT_URL,
  CONSULTA_URL,
  CUPOS,
  CUPO_WHATSAPP_URL,
  DOS_PARTES_URL,
  TRANSFERENCIA,
  WHATSAPP_VISIBLE,
} from "./datos";

const nuevaPestana = { target: "_blank", rel: "noopener noreferrer" } as const;

const PASOS_PERU = [
  {
    titulo: `Paga ${PROMO_PRICE_PEN}`,
    texto: `O la primera parte, de ${CUOTA_PEN}. La segunda, hasta el martes ${FECHA_INICIO}.`,
  },
  {
    titulo: "Envía tu comprobante",
    texto: "Por WhatsApp, con tu nombre y tu correo.",
  },
  {
    titulo: "Recibe tu confirmación",
    texto: "Y te sumamos al grupo privado.",
  },
];

/** Precio y las dos formas de pagar: Hotmart o, desde Perú, Yape, Plin y transferencia. */
export function Pago() {
  return (
    <section id="inversion" className="scroll-mt-16">
      <div className={`${contenedor} py-16 lg:py-28`}>
        <h2 className={h2}>Separa tu cupo</h2>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:mt-12 lg:grid-cols-2">
          <article className="flex flex-col rounded-3xl bg-primary-400 p-6 sm:p-10">
            <p className="text-lg font-bold">
              Antes <s className="decoration-2">{REGULAR_PRICE_PEN}</s>
            </p>
            <p className="text-7xl font-extrabold leading-none tracking-tight sm:text-8xl">
              {PROMO_PRICE_PEN}
            </p>
            <p className="mt-4 max-w-[38ch] text-xl">
              Por persona, el curso completo. Son 16 horas en vivo, menos de S/
              25 por hora.
            </p>
            <div className="mt-auto pt-9">
              <a
                href={CHECKOUT_URL}
                {...nuevaPestana}
                className={`${boton} w-full sm:w-auto`}
              >
                Quiero mi cupo
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <p className="mt-4 text-lg">
                Pago seguro con Hotmart desde cualquier país: tarjeta, cuotas y
                métodos locales.
              </p>
              <div className="mt-7 border-t-2 border-[#171717] pt-6 text-lg">
                <p>
                  <strong className="block text-2xl font-extrabold">
                    O en 2 partes de {CUOTA_PEN}
                  </strong>
                  Sin recargo. La segunda se paga hasta el día de inicio.
                </p>
                <a
                  href={DOS_PARTES_URL}
                  {...nuevaPestana}
                  className={`mt-3 inline-block font-bold underline decoration-4 underline-offset-4 ${foco}`}
                >
                  Pagar en 2 partes
                </a>
              </div>
            </div>
          </article>

          <article className="flex flex-col rounded-3xl bg-white p-6 sm:p-10">
            <h3 className="flex items-start gap-3 text-2xl font-extrabold leading-tight tracking-tight text-balance sm:text-3xl">
              <PEFlag className="mt-1 h-5 w-7 shrink-0 rounded-[3px] ring-1 ring-[#171717]/20 sm:mt-1.5" />
              ¿Estás en Perú? Paga con Yape, Plin o transferencia
            </h3>

            <div className="mt-7 flex flex-col gap-7 sm:flex-row sm:gap-9">
              <div className="w-44 shrink-0 self-center sm:self-start">
                <Image
                  src={yapeQR}
                  alt="QR de Yape y Plin de Innodesign"
                  sizes="176px"
                  className="h-auto w-full rounded-xl border-[3px] border-[#171717]"
                />
                <p className="mt-3 flex items-center justify-center gap-4">
                  <Image
                    src={yapeImage}
                    alt="Yape"
                    width={48}
                    height={28}
                    className="h-7 w-auto"
                  />
                  <Image
                    src={plinImage}
                    alt="Plin"
                    width={48}
                    height={28}
                    className="h-7 w-auto"
                  />
                </p>
              </div>
              <ol className="flex-1 space-y-5 text-lg">
                {PASOS_PERU.map(({ titulo, texto }, i) => (
                  <li key={titulo} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#171717] text-base font-extrabold text-white">
                      {i + 1}
                    </span>
                    <p className="text-[#4a4a4a]">
                      <strong className="block font-extrabold text-[#171717]">
                        {titulo}
                      </strong>
                      {texto}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <details className="hm-abre group mt-7 border-y border-[#171717]/20 py-4 [&_summary::-webkit-details-marker]:hidden">
              <summary
                className={`flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold ${foco}`}
              >
                Datos para transferencia
                <Plus className="h-6 w-6 shrink-0 transition-transform duration-200 group-open:rotate-45" />
              </summary>
              <dl className="mt-3 text-base sm:text-lg">
                {TRANSFERENCIA.map(([k, v]) => (
                  <div
                    key={k}
                    className="flex items-baseline justify-between gap-4 py-1.5"
                  >
                    <dt className="shrink-0 text-[#4a4a4a]">{k}</dt>
                    <dd className="text-right font-bold">{v}</dd>
                  </div>
                ))}
              </dl>
            </details>

            <div className="mt-auto pt-7">
              <a
                href={CUPO_WHATSAPP_URL}
                {...nuevaPestana}
                className={`${botonLinea} w-full sm:w-auto`}
              >
                <WhatsAppIcon className="h-5 w-5" />
                Separar por WhatsApp
              </a>
            </div>
          </article>
        </div>

        <p className="mt-6 text-lg text-[#4a4a4a]">
          Precio válido hasta agotar los {CUPOS} cupos. ¿Dudas antes de pagar?
          Escríbeme al{" "}
          <a
            href={CONSULTA_URL}
            {...nuevaPestana}
            className={`whitespace-nowrap text-[#171717] ${enlace}`}
          >
            {WHATSAPP_VISIBLE}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
