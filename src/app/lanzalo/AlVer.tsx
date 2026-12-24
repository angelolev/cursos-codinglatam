"use client";
import { useEffect, useRef } from "react";

// Deja en espera las animaciones CSS de sus hijos (ver lanzalo.css) y las
// lanza cuando el bloque entra en pantalla. Si este script no llega a correr,
// las animaciones se reproducen al cargar y todo queda visible igual.
export function AlVer({
  children,
  className,
  asoma = 0.18,
}: {
  children: React.ReactNode;
  className?: string;
  /** Fracción de la pantalla que debe subir el bloque para animarse. */
  asoma?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (
      !el ||
      el.getBoundingClientRect().top < window.innerHeight * (1 - asoma)
    )
      return;
    const animaciones = el.getAnimations({ subtree: true });
    if (!animaciones.length) return;
    animaciones.forEach((a) => {
      a.pause();
      a.currentTime = 0;
    });
    const lanzar = () => animaciones.forEach((a) => a.play());
    const io = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        lanzar();
        io.disconnect();
      },
      { rootMargin: `0px 0px -${asoma * 100}% 0px` },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      lanzar();
    };
  }, [asoma]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
