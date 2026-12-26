"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Check, Pause, Play, RotateCcw } from "lucide-react";
import { CLASES, Producto } from "./Producto";

// Portada: la idea enredada se ordena clase a clase y, al llegar a la quinta,
// el producto está terminado. Avanza sola una vez cuando entra en pantalla;
// los números llevan a cualquier clase y el botón la pausa o la repite.

const MARANA =
  "M161.8 154.8C160.4 156.5 157.3 162 153.7 164.6C150 167.3 145.2 169.6 140 170.7C134.9 171.8 128.8 172.2 123 171.4C117.2 170.6 110.8 168.7 105.3 166.0C99.8 163.2 94.4 159.3 90.1 154.9C85.9 150.5 82.3 145 80 139.6C77.8 134.3 76.6 128.1 76.5 122.6C76.5 117.1 77.7 111.3 79.7 106.4C81.6 101.5 84.8 96.9 88.2 93.3C91.6 89.7 95.9 86.8 100 84.8C104 82.8 108.5 81.7 112.4 81.3C116.3 80.9 120.1 81.5 123.2 82.5C126.3 83.4 128.9 85.2 130.9 87.0C132.8 88.9 134.2 91.3 134.9 93.7C135.7 96 135.8 98.7 135.6 101.2C135.3 103.8 134.5 106.4 133.4 109.0C132.3 111.5 130.9 114.1 129.2 116.6C127.4 119.2 125.4 121.7 123.1 124.2C120.7 126.7 118.1 129.2 115 131.5C111.9 133.8 108.5 136.2 104.6 138.1C100.7 140 96.3 141.8 91.7 142.9C87 144 81.8 144.9 76.8 144.7C71.7 144.6 66.2 143.8 61.4 142.1C56.6 140.3 51.7 137.7 48.1 134.3C44.5 130.9 41.2 126.4 39.8 121.6C38.3 116.9 37.9 111.1 39.3 105.7C40.8 100.3 43.9 94.2 48.6 89.2C53.3 84.3 60.1 79.2 67.7 76.0C75.3 72.7 85 70.4 94.3 69.8C103.6 69.1 114.2 69.8 123.7 72.1C133.1 74.3 143 78.3 150.9 83.2C158.9 88.1 166.3 94.7 171.5 101.4C176.6 108.2 180.3 116.3 181.9 123.8C183.5 131.2 183 139.4 181 146.2C179 153 174.8 159.7 169.9 164.8C164.9 169.9 158.1 174 151.4 176.6C144.7 179.1 136.7 180.3 129.7 180.1C122.6 179.9 115.1 178.1 109 175.6C102.8 173 97.1 169 92.7 164.7C88.4 160.5 85 155.2 82.8 150.1C80.6 145 79.7 139.3 79.6 134.2C79.5 129.1 80.6 124 82.1 119.4C83.6 114.9 86.1 110.7 88.7 107.0C91.3 103.3 94.4 100.1 97.6 97.3C100.8 94.6 104.3 92.3 107.8 90.4C111.3 88.4 114.9 86.9 118.6 85.8C122.3 84.7 126.2 83.9 130.1 83.6C134 83.4 138.1 83.4 142.1 84.2C146.2 85 150.5 86.2 154.4 88.2C158.2 90.3 162.3 93 165.5 96.5C168.7 99.9 171.7 104.3 173.5 109.1C175.3 113.9 176.5 119.6 176.1 125.3C175.7 131.1 174.2 137.6 171.1 143.5C168.1 149.4 163.5 155.7 157.7 160.7C151.9 165.8 144.3 170.7 136.3 174.0C128.3 177.2 118.8 179.6 109.7 180.3C100.5 181 90.4 180.3 81.6 178.1C72.8 175.9 63.8 172 56.9 167.2C49.9 162.4 43.7 155.9 39.8 149.3C35.9 142.7 33.7 134.8 33.5 127.6C33.3 120.4 35.3 112.7 38.8 106.2C42.2 99.7 48 93.5 54.2 88.9C60.5 84.3 68.7 80.6 76.5 78.6C84.3 76.6 93.3 76 101.1 76.6C108.9 77.3 117 79.6 123.4 82.5C129.9 85.5 135.7 89.9 139.9 94.3C144.1 98.7 147 104.1 148.5 109.0C150.1 113.9 150.1 119.3 149.2 123.7C148.3 128.2 146 132.5 143.3 136.0C140.6 139.4 136.7 142.3 133 144.3C129.2 146.4 124.8 147.7 120.7 148.5C116.6 149.2 112.3 149.2 108.3 148.9C104.3 148.6 100.4 147.6 96.7 146.5C93.1 145.3 89.6 143.7 86.4 141.9C83.1 140 80 137.9 77.1 135.5C74.3 133.1 71.5 130.4 69.2 127.3C66.9 124.2 64.6 120.7 63.1 116.9C61.6 113.1 60.4 108.8 60.3 104.4C60.1 100 60.6 95.1 62.3 90.4C64 85.8 66.7 80.7 70.7 76.5C74.6 72.2 79.9 67.9 86.1 64.8C92.2 61.8 99.8 59.1 107.6 58.1C115.4 57 118.1 54.2 132.9 58.5C147.6 62.8 181.4 69.8 196 84.0C210.6 98.2 213 136.5 220.5 144.0C228 151.5 234.3 135.2 241.2 128.9C248.2 122.7 255.1 111.2 262 106.4";
const ONDA =
  "M262 106.4C268.9 101.6 275.8 99 282.8 100.0C289.7 100.9 296.6 107.8 303.5 112.2C310.4 116.6 317.3 123.8 324.2 126.6C331.2 129.3 338.1 129.7 345 128.7C351.9 127.6 358.8 122.9 365.8 120.3C372.7 117.8 379.6 114.3 386.5 113.2C393.4 112.1 400.3 112.9 407.2 113.6C414.2 114.4 421.1 116.7 428 117.6C434.9 118.4 441.8 118.9 448.8 118.9C455.7 119 462.6 118.2 469.5 118.0C476.4 117.8 483.3 118 490.2 118.0C497.2 118 504.4 117.9 511 118.0C517.6 118.1 523.5 116.3 530 118.5C536.5 120.7 545.3 124.9 550 131.0C554.7 137.1 556.7 143.5 558 155.0C559.3 166.5 558 184.2 558 200.0C558 215.8 558 233.3 558 250.0C558 266.7 558 291.7 558 300";

// Centro de cada número en el dibujo y cuánto de la línea lleva hasta ahí.
const PUNTOS = [
  { x: 262, y: 106.4, avance: 0 },
  { x: 345, y: 128.7, avance: 0.195 },
  { x: 428, y: 117.6, avance: 0.377 },
  { x: 511, y: 118, avance: 0.551 },
  { x: 558, y: 300, avance: 1 },
];
const CAJA = { x: 12, y: 38, ancho: 588, alto: 262 };
// Milisegundos que se queda en cada clase antes de pasar a la siguiente.
const PAUSAS = [4300, 4000, 4800, 4800];
const ULTIMA = CLASES.length - 1;

export function ClaseAClase() {
  const [clase, setClase] = useState(0);
  const [avanza, setAvanza] = useState(false);
  const [vuelta, setVuelta] = useState(0);
  const caja = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = caja.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setClase(ULTIMA);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setVuelta((v) => v + 1);
        setAvanza(true);
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!avanza) return;
    if (clase === ULTIMA) {
      setAvanza(false);
      return;
    }
    const id = setTimeout(() => setClase(clase + 1), PAUSAS[clase]);
    return () => clearTimeout(id);
  }, [avanza, clase]);

  function elegir(i: number) {
    setAvanza(false);
    setClase(i);
  }

  function alternar() {
    if (clase === ULTIMA) {
      setClase(0);
      setVuelta((v) => v + 1);
      setAvanza(true);
    } else setAvanza(!avanza);
  }

  const [Icono, accion] = avanza
    ? [Pause, "Pausar"]
    : clase === ULTIMA
      ? [RotateCcw, "Ver de nuevo"]
      : [Play, "Continuar"];

  return (
    <figure ref={caja} className="w-full">
      <div className="relative">
        <svg
          aria-hidden
          viewBox={`${CAJA.x} ${CAJA.y} ${CAJA.ancho} ${CAJA.alto}`}
          className="block h-auto w-full overflow-visible"
          fill="none"
          stroke="#171717"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            className="lz-trazo"
            style={{ "--t": "1.3s", "--curva": "linear" } as CSSProperties}
            pathLength={1}
            d={MARANA}
          />
          <path d={ONDA} strokeOpacity="0.14" />
          <path
            d={ONDA}
            pathLength={1}
            strokeDasharray="1 1.1"
            strokeDashoffset={clase === 0 ? 1.02 : 1 - PUNTOS[clase].avance}
            className="transition-[stroke-dashoffset] duration-700 ease-in-out motion-reduce:transition-none"
          />
        </svg>

        <p
          key={clase}
          className="lz-sube absolute bottom-3 left-[4.8%] right-[14%] text-lg font-extrabold leading-tight tracking-tight sm:bottom-4 sm:text-2xl"
        >
          <span className="rounded bg-primary-400 px-1.5 py-0.5">
            Clase {clase + 1}
          </span>{" "}
          <span className="max-[430px]:mt-1.5 max-[430px]:block">
            {CLASES[clase].titulo}
          </span>
        </p>

        {PUNTOS.map((p, i) => (
          <button
            key={i}
            type="button"
            onClick={() => elegir(i)}
            aria-label={`Clase ${i + 1}: ${CLASES[i].titulo}`}
            aria-current={clase === i ? "step" : undefined}
            style={{
              left: `${((p.x - CAJA.x) / CAJA.ancho) * 100}%`,
              top: `${((p.y - CAJA.y) / CAJA.alto) * 100}%`,
            }}
            className={`absolute z-10 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-[3px] text-base font-extrabold transition duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] sm:h-10 sm:w-10 sm:border-4 sm:text-lg ${
              i <= clase
                ? "border-[#171717] bg-primary-400"
                : "border-[#d9d5cc] bg-[#f6f1e7] text-[#6b6b6b] hover:border-[#171717]"
            } ${clase === i ? "scale-115" : ""}`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      <div className="relative ml-[4.3%] mr-[6.7%]">
        <div
          aria-hidden
          key={vuelta}
          className="overflow-hidden rounded-2xl rounded-tr-none border-2 border-[#171717] bg-white shadow-[0_40px_70px_-35px_rgba(53,32,27,0.6)]"
        >
          <Producto clase={clase} />
        </div>
        {clase === ULTIMA && (
          <p
            aria-hidden
            style={{ "--d": "0.5s" } as CSSProperties}
            className="lz-aparece absolute -bottom-5 -right-2 flex items-center gap-1.5 rounded-full border-2 border-[#171717] bg-primary-400 px-4 py-2 text-base font-extrabold sm:-right-5"
          >
            <Check className="h-5 w-5" strokeWidth={3.5} />
            Publicado
          </p>
        )}
      </div>

      <figcaption className="ml-[4.3%] mt-3 flex items-center gap-4 text-sm text-[#4a4a4a]">
        <button
          type="button"
          onClick={alternar}
          className="flex min-h-9 cursor-pointer items-center gap-1.5 font-bold text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717]"
        >
          <Icono className="h-4 w-4" strokeWidth={2.5} />
          {accion}
        </button>
        Ejemplo ilustrativo
      </figcaption>
    </figure>
  );
}
