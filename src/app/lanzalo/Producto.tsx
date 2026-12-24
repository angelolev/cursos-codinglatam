import type { CSSProperties, ReactNode } from "react";
import {
  Bell,
  Check,
  Globe,
  MousePointer2,
  MessageCircle,
  X,
} from "lucide-react";

// El ejemplo de la página: Carmen vende tortas por WhatsApp y se le pierden
// los pedidos. Es siempre la misma ventana, y en cada clase gana algo nuevo.
// La usan la portada (ClaseAClase) y el temario (Semana). Es ilustrativo.

export const CLASES = [
  {
    titulo: "La idea, en una hoja",
    mensaje:
      "Vendo tortas por WhatsApp y se me pierden los pedidos. ¿Qué construyo primero?",
  },
  {
    titulo: "Ya se ve en pantalla",
    mensaje:
      "Haz una página con mis tortas, un día para elegir y un botón para pedir.",
  },
  {
    titulo: "Ya recibe pedidos",
    mensaje:
      "Cuando alguien pida, guarda el pedido y muéstramelo en una lista.",
  },
  {
    titulo: "Una clienta la prueba",
    mensaje:
      "Una clienta no supo dónde decir para cuántas personas. Agrega esa opción.",
  },
  {
    titulo: "Producto terminado",
    mensaje: "Publícala en internet y dame el enlace para compartirla.",
  },
];

const d = (retraso: number, fondo?: string) =>
  ({
    "--d": `${retraso}s`,
    ...(fondo && { "--fondo": fondo }),
  }) as CSSProperties;

const TORTAS = [
  { nombre: "Chocolate", masa: "#6b4230", crema: "#3f251a" },
  { nombre: "Vainilla", masa: "#f0d08c", crema: "#fff6df" },
  { nombre: "Fresa", masa: "#f3b6ae", crema: "#d9675f" },
];

function Torta({ masa, crema }: { masa: string; crema: string }) {
  return (
    <svg viewBox="0 0 64 44" className="h-11 w-auto sm:h-12">
      <ellipse cx="32" cy="39" rx="29" ry="4" fill="#171717" opacity="0.12" />
      <path d="M9 18h46v17a4 4 0 0 1-4 4H13a4 4 0 0 1-4-4z" fill={masa} />
      <path
        d="M9 20a5 5 0 0 1 5-5h36a5 5 0 0 1 5 5v4c0 5-6 5-6 1 0 6-8 6-8 0 0 4-7 4-7 0 0 7-8 7-8 0 0 4-7 4-7 0 0 5-10 5-10-1z"
        fill={crema}
      />
      <circle cx="32" cy="10" r="4.5" fill="#d23b3b" />
      <path
        d="M32 6c1-3 3-4 5-4"
        fill="none"
        stroke="#171717"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Opcion({
  children,
  elegida,
  retraso,
}: {
  children: ReactNode;
  elegida?: boolean;
  /** Si llega, la opción se marca en ese momento. */
  retraso?: number;
}) {
  return (
    <span
      style={retraso === undefined ? undefined : d(retraso)}
      className={`flex h-8 flex-1 items-center justify-center rounded-md border-2 text-sm font-bold ${
        elegida
          ? `border-[#171717] bg-primary-400 ${retraso === undefined ? "" : "lz-elige"}`
          : "border-[#171717]/15"
      }`}
    >
      {children}
    </span>
  );
}

/** Clase 1: el problema y lo que se decide construir. */
function Hoja() {
  return (
    <div className="flex h-full flex-col justify-center">
      <p className="lz-sube text-lg font-extrabold leading-snug sm:text-xl">
        “Me piden tortas por WhatsApp y se me pierden los pedidos.”
      </p>
      <ul className="mt-5 space-y-2.5 font-bold">
        {["Ver las tortas", "Elegir el día", "Dejar el pedido"].map((t, i) => (
          <li
            key={t}
            className="lz-sube flex items-center gap-2.5"
            style={d(0.8 + i * 0.35)}
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-400">
              <Check className="h-4 w-4" strokeWidth={3} />
            </span>
            {t}
          </li>
        ))}
      </ul>
      <p
        className="lz-sube mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold text-[#6b6b6b]"
        style={d(2.1)}
      >
        Para después:
        {["Delivery", "Pagos", "Puntos"].map((t) => (
          <span key={t} className="flex items-center gap-1">
            <X className="h-3.5 w-3.5" strokeWidth={3} />
            {t}
          </span>
        ))}
      </p>
    </div>
  );
}

/** Clases 2 a 5: la misma página, cada vez más completa. */
function Tienda({ clase }: { clase: number }) {
  const boceto = clase === 1;
  const pide = clase === 2;
  const prueba = clase === 3;
  const lista = clase === 4;
  // Lo que ya se eligió en una clase anterior aparece marcado desde el inicio.
  const elegido = clase >= 2;
  return (
    <div className="relative flex h-full flex-col justify-between">
      <p
        className={`text-lg font-extrabold leading-none sm:text-xl ${boceto ? "lz-aparece origin-left" : ""}`}
      >
        Tortas Carmen
      </p>

      <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
        {TORTAS.map((t, i) => {
          const suya = elegido && i === 0;
          return (
            <div
              key={t.nombre}
              style={
                boceto
                  ? d(0.3 + i * 0.2)
                  : pide && suya
                    ? d(0.7, "#f6f1e7")
                    : {}
              }
              className={`flex flex-col items-center rounded-lg border-2 pb-1.5 pt-2.5 ${
                suya
                  ? `border-[#171717] bg-primary-100 ${pide ? "lz-elige" : ""}`
                  : `border-transparent bg-[#f6f1e7] ${boceto ? "lz-boceto" : ""}`
              }`}
            >
              <span
                className={boceto ? "lz-aparece" : ""}
                style={boceto ? d(0.9 + i * 0.2) : undefined}
              >
                <Torta masa={t.masa} crema={t.crema} />
              </span>
              <span className="mt-1 text-xs font-bold sm:text-sm">
                {t.nombre}
              </span>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div
          className={boceto ? "lz-sube" : ""}
          style={boceto ? d(1.5) : undefined}
        >
          <p className="mb-1 text-xs font-bold text-[#4a4a4a]">¿Qué día?</p>
          <div className="flex gap-1">
            <Opcion>Vie</Opcion>
            <Opcion elegida={elegido} retraso={pide ? 1.5 : undefined}>
              Sáb
            </Opcion>
            <Opcion>Dom</Opcion>
          </div>
        </div>
        {clase >= 3 && (
          <div
            className={`relative ${prueba ? "lz-aparece" : ""}`}
            style={prueba ? d(1.9) : undefined}
          >
            <p className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[#4a4a4a]">
              ¿Cuántos?
              {prueba && (
                <span className="rounded bg-[#171717] px-1.5 py-px text-[0.65rem] text-white">
                  Nuevo
                </span>
              )}
            </p>
            <div className="flex gap-1">
              <Opcion>10</Opcion>
              <Opcion elegida retraso={prueba ? 2.7 : undefined}>
                20
              </Opcion>
              <Opcion>30</Opcion>
            </div>
          </div>
        )}
      </div>

      <p
        className={`relative flex h-10 items-center justify-center rounded-lg bg-[#171717] font-bold text-white ${boceto ? "lz-sube" : pide ? "lz-clic" : ""}`}
        style={boceto ? d(1.8) : pide ? d(2.4) : undefined}
      >
        Pedir torta
      </p>

      {/* Lo que ve Carmen */}
      <p
        className={`flex h-10 items-center gap-2 rounded-lg px-3 text-[0.8rem] font-bold leading-tight sm:text-sm ${
          boceto
            ? "lz-sube border-2 border-dashed border-[#171717]/20 text-[#6b6b6b]"
            : `bg-primary-400 ${pide ? "lz-sube" : lista ? "lz-aparece" : ""}`
        }`}
        style={boceto ? d(2.2) : pide ? d(2.8) : lista ? d(1.2) : undefined}
      >
        {boceto ? (
          "Todavía no guarda pedidos"
        ) : lista ? (
          <>
            <Bell className="h-4 w-4 shrink-0" strokeWidth={2.5} />3 pedidos
            nuevos para el sábado
          </>
        ) : (
          <>
            <Check className="h-4 w-4 shrink-0" strokeWidth={3} />
            Pedido guardado: Chocolate, sábado
          </>
        )}
      </p>

      {pide && (
        <MousePointer2
          className="lz-recorre absolute left-1/2 top-[74%] h-6 w-6 fill-white opacity-0"
          strokeWidth={2.25}
        />
      )}
      {prueba && (
        <p
          className="lz-aparece absolute -right-1 -top-1 flex max-w-[13.5rem] origin-top-right items-start gap-2 rounded-2xl rounded-tr-sm bg-[#171717] px-3.5 py-2.5 text-sm font-semibold leading-snug text-white"
          style={d(0.4)}
        >
          <MessageCircle className="mt-0.5 h-4 w-4 shrink-0" />
          ¿Dónde digo para cuántas personas es?
        </p>
      )}
    </div>
  );
}

/** La ventana del ejemplo al final de una clase (0 a 4). */
export function Producto({ clase }: { clase: number }) {
  return (
    <>
      <div className="flex h-11 items-center gap-1.5 border-b border-[#171717]/10 px-4">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-2.5 w-2.5 rounded-full bg-[#171717]/15" />
        ))}
        <span
          className={`ml-2 flex h-6 items-center gap-1.5 rounded-full px-3 text-xs font-bold transition-colors duration-500 ${clase === 4 ? "bg-primary-400" : "w-36 bg-[#171717]/[0.07]"}`}
        >
          {clase === 4 && (
            <>
              <Globe className="h-3.5 w-3.5" strokeWidth={2.5} />
              tortas-carmen, en internet
            </>
          )}
        </span>
      </div>
      <div key={clase} className="h-[19.5rem] p-4 sm:h-[20.5rem] sm:p-5">
        {clase === 0 ? <Hoja /> : <Tienda clase={clase} />}
      </div>
    </>
  );
}
