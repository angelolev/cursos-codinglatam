"use client";
import { useState } from "react";
import { Play } from "lucide-react";
import { foco } from "./estilos";

/** Video de YouTube que recién se carga al tocarlo. */
export function Video({ id, titulo }: { id: string; titulo: string }) {
  const [abierto, setAbierto] = useState(false);
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#171717] lg:aspect-[21/9]">
      {abierto ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={titulo}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setAbierto(true)}
          className={`group absolute inset-0 cursor-pointer text-left text-white ${foco}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-40 transition-opacity duration-300 group-hover:opacity-55"
          />
          <span className="absolute inset-x-5 bottom-5 flex items-center gap-4 sm:inset-x-8 sm:bottom-8 sm:gap-5">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary-400 text-[#171717] transition-transform duration-200 group-hover:scale-105 sm:h-20 sm:w-20">
              <Play className="ml-1 h-6 w-6 fill-current sm:h-8 sm:w-8" />
            </span>
            <span className="max-w-[24ch] text-xl font-extrabold leading-tight sm:text-3xl">
              Escúchalo de nuestros alumnos
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
