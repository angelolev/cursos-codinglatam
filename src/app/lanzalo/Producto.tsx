import type { CSSProperties, ReactNode } from "react";
import { Fraunces } from "next/font/google";
import Image, { type StaticImageData } from "next/image";
import {
  ArrowUp,
  Bell,
  CalendarDays,
  Check,
  Lock,
  MousePointer2,
  Plus,
  RotateCw,
  Users,
} from "lucide-react";
import tortaChocolate from "@/assets/lanzalo/torta-chocolate.webp";
import tortaFresa from "@/assets/lanzalo/torta-fresa.webp";
import tortaVainilla from "@/assets/lanzalo/torta-vainilla.webp";
import { Logo } from "./herramientas";
import "./ejemplo.css";

// El ejemplo de la página: Carmen vende tortas por WhatsApp y se le pierden
// los pedidos. Es siempre el mismo navegador, y en cada clase gana algo nuevo.
// Lo usan la portada (ClaseAClase) y el temario (Semana). Es ilustrativo: la
// tienda, los pedidos y las personas son inventados.
//
// Todo mide en múltiplos de --u (ver ejemplo.css), que depende del ancho de la
// ventana: se ve igual de fino en un celular que en una pantalla grande.

const marca = Fraunces({
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
  preload: false,
  variable: "--tc-marca",
});

export const CLASES = [
  {
    titulo: "La idea, hecha un plan",
    mensaje:
      "Vendo tortas por WhatsApp y se me pierden los pedidos. ¿Qué construyo primero?",
  },
  {
    titulo: "Ya se ve en pantalla",
    mensaje:
      "Haz una página cálida con mis tortas, sus precios y un botón para pedir.",
  },
  {
    titulo: "Ya recibe pedidos",
    mensaje:
      "Cuando alguien pida, guarda el pedido con su nombre y el día de entrega.",
  },
  {
    titulo: "Una clienta la prueba",
    mensaje:
      "Una clienta no supo dónde decir para cuántas personas. Agrega esa opción.",
  },
  {
    titulo: "Producto terminado",
    mensaje:
      "Publícala en internet y hazme un panel con los pedidos de cada día.",
  },
];

/** Retraso de una animación de lanzalo.css, en segundos. */
const d = (retraso: number, fondo?: string) =>
  ({
    "--d": `${retraso}s`,
    ...(fondo && { "--fondo": fondo }),
  }) as CSSProperties;

// Fotos generadas con IA y recortadas; son parte del ejemplo.
const TORTAS = [
  { nombre: "Chocolate", foto: tortaChocolate, precio: 95, fondo: "#f1dfd3" },
  { nombre: "Vainilla", foto: tortaVainilla, precio: 75, fondo: "#f8edcf" },
  { nombre: "Fresa", foto: tortaFresa, precio: 85, fondo: "#fadcd9" },
];

function Foto({
  src,
  className,
  sizes = "128px",
}: {
  src: StaticImageData;
  className?: string;
  sizes?: string;
}) {
  return (
    <Image
      src={src}
      alt=""
      sizes={sizes}
      loading="eager"
      className={className}
    />
  );
}

/** Clase 1: la conversación con Claude y el plan que sale de ella. */
function Plan() {
  return (
    <div className="tc-plan">
      <div className="tc-chat">
        <p className="tc-yo lz-sube">
          Me piden tortas por WhatsApp y se me pierden los pedidos.
        </p>
        <div className="tc-claude lz-sube" style={d(0.6)}>
          <Logo id="claude" className="tc-ico" />
          <p>
            Empecemos por una sola cosa: que cada pedido quede anotado, con su
            día.
          </p>
        </div>
        <p className="tc-yo lz-sube" style={d(1.2)}>
          ¡Eso! Lo demás, después.
        </p>
        <p className="tc-escribe">
          Escríbele a Claude
          <span>
            <ArrowUp />
          </span>
        </p>
      </div>
      <div className="tc-doc lz-sube" style={d(1.5)}>
        <p className="tc-marca">Tortas Carmen</p>
        <p className="tc-gris">Plan de la primera versión</p>
        <dl>
          <div>
            <dt>Para</dt>
            <dd>Clientas que hoy piden por WhatsApp</dd>
          </div>
          <div>
            <dt>Hace</dt>
            <dd>Recibir pedidos con torta y día</dd>
          </div>
        </dl>
        <div className="tc-bocetos">
          {["Tienda", "Pedido", "Panel"].map((t, i) => (
            <div key={t} className="lz-sube" style={d(2 + i * 0.25)}>
              <span className={`tc-boceto tc-boceto-${i}`}>
                <i />
                <i />
                <i />
                <i />
              </span>
              {t}
            </div>
          ))}
        </div>
        <p className="tc-luego lz-sube" style={d(2.9)}>
          Para después: <s>Delivery</s> <s>Pagos</s> <s>Puntos</s>
        </p>
      </div>
    </div>
  );
}

/** Clases 2 y 5: la tienda, armándose o ya terminada. */
function Tienda({ arma = false }: { arma?: boolean }) {
  const paso = (clase: string, retraso: number) =>
    arma ? { className: `${clase} lz-sube`, style: d(retraso) } : { className: clase };
  return (
    <div className="tc-tienda">
      <div {...paso("tc-nav", 0)}>
        <p className="tc-marca">Tortas Carmen</p>
        <p className="tc-enlaces">
          <span>Tortas</span>
          <span>Cómo pedir</span>
          <span>Contacto</span>
        </p>
        <span className="tc-boton">Pedir</span>
      </div>
      <div {...paso("tc-portada", 0.35)}>
        <div>
          <p className="tc-marca">Una torta hecha para tu día</p>
          <p>Horneada en casa, con dos días de anticipación.</p>
          <span className="tc-boton tc-boton-claro">Ver tortas</span>
        </div>
        <span
          className={`tc-estrella ${arma ? "lz-aparece" : ""}`}
          style={arma ? d(0.8) : undefined}
        >
          <Foto src={tortaChocolate} sizes="260px" />
        </span>
      </div>
      <div className="tc-lista">
        {TORTAS.map((t, i) => (
          <div key={t.nombre} {...paso("tc-torta", 1.2 + i * 0.22)}>
            <span style={{ background: t.fondo }}>
              <Foto src={t.foto} />
            </span>
            <p>{t.nombre}</p>
            <p className="tc-gris">
              desde <b>S/ {t.precio}</b>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

const DIAS = [
  ["Jue", 14],
  ["Vie", 15],
  ["Sáb", 16],
  ["Dom", 17],
] as const;

function Dias({ retraso }: { retraso?: number }) {
  return (
    <div className="tc-dias">
      {DIAS.map(([dia, n]) => (
        <span
          key={dia}
          className={
            n === 16 ? `tc-si ${retraso === undefined ? "" : "lz-elige"}` : ""
          }
          style={
            n === 16 && retraso !== undefined ? d(retraso, "#fff") : undefined
          }
        >
          {dia}
          <b>{n}</b>
        </span>
      ))}
    </div>
  );
}

const FILAS = [
  ["Rosa Medina", "Vainilla", "vie 15"],
  ["Jorge Salas", "Fresa", "sáb 16"],
  ["Elena Ríos", "Chocolate", "dom 17"],
  ["Marco Vela", "Vainilla", "dom 17"],
];

/** Clase 3: alguien pide y el pedido aparece guardado en la base de datos. */
function Pedido() {
  return (
    <div className="tc-pedido">
      <div className="tc-form">
        <div className="tc-elegida">
          <span>
            <Foto src={tortaChocolate} />
          </span>
          <div>
            <p className="tc-marca">Torta de chocolate</p>
            <p className="tc-gris">Bizcocho húmedo y fresas</p>
          </div>
        </div>
        <p className="tc-campo">Día de entrega</p>
        <Dias retraso={0.9} />
        <p className="tc-campo">A nombre de</p>
        <p className="tc-entrada">
          <span className="tc-escrito">Lucía Paredes</span>
        </p>
        <div className="tc-total">
          <p>
            <span className="tc-gris">Total</span>
            <b>S/ 95</b>
          </p>
          <span className="tc-boton lz-clic" style={d(2.4)}>
            Confirmar pedido
          </span>
        </div>
      </div>
      <div className="tc-datos">
        <p>
          <Logo id="supabase" className="tc-ico" />
          pedidos
          <span className="lz-sube" style={d(2.9)}>
            <Check /> Guardado
          </span>
        </p>
        <div className="tc-fila tc-cabeza">
          <span>cliente</span>
          <span>torta</span>
          <span>entrega</span>
        </div>
        <div className="tc-fila tc-nueva lz-sube" style={d(2.7)}>
          <span>Lucía Paredes</span>
          <span>Chocolate</span>
          <span>sáb 16</span>
        </div>
        {FILAS.map((f) => (
          <div key={f[0]} className="tc-fila">
            {f.map((v) => (
              <span key={v}>{v}</span>
            ))}
          </div>
        ))}
      </div>
      <MousePointer2 className="tc-cursor" strokeWidth={1.75} />
    </div>
  );
}

function Mensaje({
  inicial,
  nombre,
  children,
  retraso,
  className = "",
}: {
  inicial: string;
  nombre: string;
  children: ReactNode;
  retraso: number;
  className?: string;
}) {
  return (
    <div className={`tc-nota lz-sube ${className}`} style={d(retraso)}>
      <p>
        <span>{inicial}</span>
        {nombre}
      </p>
      {children}
    </div>
  );
}

/** Clase 4: una clienta la usa en su celular y se corrige lo que faltaba. */
function Prueba() {
  return (
    <div className="tc-prueba">
      <Mensaje
        inicial="R"
        nombre="Rosa, clienta"
        retraso={0.4}
        className="tc-nota-a"
      >
        “Está linda. Pero ¿dónde digo para cuántas personas es?”
      </Mensaje>
      <div className="tc-celular">
        <div>
          <span className="tc-celular-foto">
            <Foto src={tortaChocolate} sizes="160px" />
          </span>
          <p className="tc-marca">Torta de chocolate</p>
          <div className="lz-aparece" style={d(1.7)}>
            <p className="tc-campo">
              <Users /> ¿Para cuántos?
            </p>
            <div className="tc-dias tc-personas">
              <span>10</span>
              <span className="tc-si lz-elige" style={d(2.5, "#fff")}>
                20
              </span>
              <span>30</span>
            </div>
          </div>
          <p className="tc-campo">
            <CalendarDays /> Entrega
          </p>
          <Dias />
          <span className="tc-boton">Confirmar pedido</span>
        </div>
      </div>
      <div className="tc-nota tc-nota-b lz-sube" style={d(1.3)}>
        <p>
          <Logo id="claudeCode" className="tc-ico" />
          Corregido
        </p>
        <ul>
          <li>
            <Check /> Elegir 10, 20 o 30 personas
          </li>
          <li>
            <Check /> El precio cambia con el tamaño
          </li>
        </ul>
      </div>
    </div>
  );
}

const PEDIDOS = [
  {
    foto: tortaChocolate,
    fondo: "#f1dfd3",
    nombre: "Lucía Paredes",
    que: "Chocolate, 20 personas",
    estado: "Nuevo",
  },
  {
    foto: tortaFresa,
    fondo: "#fadcd9",
    nombre: "Jorge Salas",
    que: "Fresa, 10 personas",
    estado: "En horno",
  },
  {
    foto: tortaVainilla,
    fondo: "#f8edcf",
    nombre: "Ana Quispe",
    que: "Vainilla, 30 personas",
    estado: "Lista",
  },
];

/** Clase 5: la tienda publicada y, encima, lo que ve Carmen. */
function Terminado() {
  return (
    <>
      <Tienda />
      <div className="tc-panel lz-sube" style={d(0.5)}>
        <p>
          <span className="tc-marca">Pedidos</span>
          <span className="tc-aviso lz-aparece" style={d(1.7)}>
            <Bell /> 1 nuevo
          </span>
        </p>
        <div className="tc-cifras">
          <p>
            <b>12</b> para el sábado 16
          </p>
          <p>
            <b>S/ 1,140</b> en ventas
          </p>
        </div>
        {PEDIDOS.map((p, i) => (
          <div
            key={p.nombre}
            className="tc-orden lz-sube"
            style={d(0.9 + i * 0.2)}
          >
            <span style={{ background: p.fondo }}>
              <Foto src={p.foto} />
            </span>
            <p>
              <b>{p.nombre}</b>
              {p.que}
            </p>
            <i data-estado={i}>{p.estado}</i>
          </div>
        ))}
      </div>
    </>
  );
}

const DIRECCIONES = [
  "claude.ai",
  "localhost:3000",
  "localhost:3000/pedir",
  "prueba--tortas-carmen.netlify.app",
  "tortas-carmen.netlify.app",
];
const PANTALLAS = [Plan, () => <Tienda arma />, Pedido, Prueba, Terminado];

/** El navegador del ejemplo al final de una clase (0 a 4). */
export function Producto({ clase }: { clase: number }) {
  const Pantalla = PANTALLAS[clase];
  return (
    <div className={`tc ${marca.variable}`}>
      <div className="tc-ventana">
        <div className="tc-barra">
          <span className="tc-puntos">
            <i />
            <i />
            <i />
          </span>
          <span className="tc-direccion">
            <Lock />
            <span>{DIRECCIONES[clase]}</span>
            <RotateCw />
          </span>
          <Plus />
        </div>
        <div key={clase} className="tc-pantalla">
          <Pantalla />
        </div>
      </div>
    </div>
  );
}
