"use client";
import { useEffect, useRef } from "react";

const DURACION = 1400;
const formato = (n: number) => `+${n.toLocaleString("en-US")}`;

/** Cuenta desde cero al entrar en pantalla. El HTML ya trae la cifra final. */
export function Contador({ hasta }: { hasta: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cuadro = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const inicio = performance.now();
        const paso = (ahora: number) => {
          // El reloj del cuadro puede ir unos ms detrás de `inicio`: sin el
          // mínimo, la cuenta arrancaría en negativo.
          const t = Math.min(Math.max((ahora - inicio) / DURACION, 0), 1);
          el.textContent = formato(Math.round(hasta * (1 - (1 - t) ** 3)));
          if (t < 1) cuadro = requestAnimationFrame(paso);
        };
        cuadro = requestAnimationFrame(paso);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(cuadro);
      el.textContent = formato(hasta);
    };
  }, [hasta]);

  return (
    <span ref={ref} className="tabular-nums">
      {formato(hasta)}
    </span>
  );
}
