"use client";
import { useState } from "react";
import { Play } from "lucide-react";
import { foco } from "./estilos";

/** Video de YouTube que recién se carga al tocarlo. */
export function Video({ id, titulo }: { id: string; titulo: string }) {
  const [abierto, setAbierto] = useState(false);
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#171717]">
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
          aria-label={`Ver el video: ${titulo}`}
          className={`group absolute inset-0 cursor-pointer text-left text-white ${foco}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <span className="absolute left-4 top-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-400 text-[#171717] transition-transform duration-200 group-hover:scale-105 sm:left-6 sm:top-6 sm:h-20 sm:w-20">
            <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" />
          </span>
        </button>
      )}
    </div>
  );
}
