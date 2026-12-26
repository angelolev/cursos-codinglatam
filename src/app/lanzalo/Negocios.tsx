import type { CSSProperties, ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";
import {
  Bell,
  BookOpen,
  CalendarCheck,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock,
  House,
  Lock,
  Package,
  PawPrint,
  Plus,
  Search,
  Store,
  Syringe,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import amoladora from "@/assets/lanzalo/alquiler-amoladora.webp";
import escalera from "@/assets/lanzalo/alquiler-escalera.webp";
import hidrolavadora from "@/assets/lanzalo/alquiler-hidrolavadora.webp";
import mezcladora from "@/assets/lanzalo/alquiler-mezcladora.webp";
import sierra from "@/assets/lanzalo/alquiler-sierra.webp";
import taladro from "@/assets/lanzalo/alquiler-taladro.webp";
import luna from "@/assets/lanzalo/mascota-luna.webp";
import michi from "@/assets/lanzalo/mascota-michi.webp";
import nube from "@/assets/lanzalo/mascota-nube.webp";
import rocco from "@/assets/lanzalo/mascota-rocco.webp";
import { AlVer } from "./AlVer";
import "./negocios.css";

// Las cuatro herramientas de "Tu negocio, con su herramienta lista", en el
// mismo orden que `ideas` en contenido.json. Cada una es una "captura" hecha
// con HTML: el sistema que usa el negocio y, encima, el celular de su cliente.
// Negocios, personas y cifras son inventados; las fotos se generaron con IA.
//
// Como el ejemplo de Carmen, todo mide en múltiplos de una unidad (--n, en
// negocios.css) que sale del ancho del recuadro. En recuadros angostos no hay
// menú ni celular: queda la pantalla principal, con letra legible.

/** Retraso de una animación de lanzalo.css, en segundos. */
const d = (retraso: number, extra?: Record<string, string>) =>
  ({ "--d": `${retraso}s`, ...extra }) as CSSProperties;

function Foto({
  src,
  className,
  sizes = "160px",
}: {
  src: StaticImageData;
  className?: string;
  sizes?: string;
}) {
  return <Image src={src} alt="" sizes={sizes} className={className} />;
}

type Menu = [LucideIcon, string][];

/** La ventana del negocio, con su menú, y el celular del cliente. */
function Sistema({
  tema,
  nombre,
  direccion,
  icono: Icono,
  menu,
  celular,
  children,
}: {
  tema: string;
  nombre: string;
  direccion: string;
  icono: LucideIcon;
  menu: Menu;
  celular: ReactNode;
  children: ReactNode;
}) {
  return (
    <div aria-hidden className={`ng ng-${tema}`}>
      <div className="ng-lienzo">
        <div className="ng-ventana">
          <div className="ng-barra">
            <span className="ng-puntos">
              <i />
              <i />
              <i />
            </span>
            <span className="ng-direccion">
              <Lock />
              {direccion}
            </span>
          </div>
          <div className="ng-app">
            <div className="ng-menu">
              <p className="ng-negocio">
                <span>
                  <Icono />
                </span>
                {nombre}
              </p>
              {menu.map(([Ico, texto], i) => (
                <p key={texto} className={i === 0 ? "ng-activo" : ""}>
                  <Ico />
                  {texto}
                </p>
              ))}
            </div>
            <div className="ng-contenido">{children}</div>
          </div>
        </div>
        <div className="ng-celular lz-sube" style={d(0.5)}>
          <div className="ng-visor">{celular}</div>
        </div>
      </div>
    </div>
  );
}

function Titulo({
  titulo,
  detalle,
  children,
}: {
  titulo: string;
  detalle: string;
  children?: ReactNode;
}) {
  return (
    <div className="ng-titulo">
      <div>
        <p>{titulo}</p>
        <p className="ng-gris">{detalle}</p>
      </div>
      {children}
    </div>
  );
}

// ---------------------------------------------------------------- Profesora

// [fila (0 = 3 p. m.), filas que ocupa, quién, tema, color]
type Clase = [number, number, string, string, number];
const SEMANA: { dia: string; n: number; clases: Clase[]; libres: number[] }[] =
  [
    {
      dia: "Lun",
      n: 11,
      clases: [
        [0, 1, "Mateo", "Fracciones", 0],
        [2, 2, "Grupo de 5.º", "Repaso", 1],
      ],
      libres: [1],
    },
    {
      dia: "Mar",
      n: 12,
      clases: [
        [1, 1, "Camila", "Álgebra", 2],
        [3, 1, "Diego", "Geometría", 3],
      ],
      libres: [0, 4],
    },
    {
      dia: "Mié",
      n: 13,
      clases: [
        [0, 1, "Valeria", "Ecuaciones", 3],
        [2, 1, "Mateo", "Decimales", 0],
      ],
      libres: [3],
    },
    {
      dia: "Jue",
      n: 14,
      clases: [
        [1, 2, "Grupo de 5.º", "Simulacro", 1],
        [4, 1, "Camila", "Álgebra", 2],
      ],
      libres: [0],
    },
    {
      dia: "Vie",
      n: 15,
      clases: [
        [0, 1, "Diego", "Áreas", 3],
        [2, 1, "Renata", "Porcentajes", 4],
      ],
      libres: [1, 3],
    },
  ];

function Profesora() {
  return (
    <Sistema
      tema="clases"
      nombre="Clases con Andrea"
      direccion="clases-con-andrea.netlify.app"
      icono={BookOpen}
      menu={[
        [CalendarDays, "Agenda"],
        [Users, "Alumnos"],
        [Clock, "Horarios"],
      ]}
      celular={
        <>
          <p className="ng-cab">
            <ChevronLeft />
            Reserva tu clase
          </p>
          <div className="ng-fechas">
            {[
              ["Mié", 13],
              ["Jue", 14],
              ["Vie", 15],
            ].map(([dia, n]) => (
              <span key={dia} className={n === 15 ? "ng-si" : ""}>
                {dia}
                <b>{n}</b>
              </span>
            ))}
          </div>
          <p className="ng-rotulo">Horas libres</p>
          <div className="ng-horas">
            {["4:00", "5:00", "6:00", "7:00"].map((h) => (
              <span key={h} className={h === "5:00" ? "ng-si" : ""}>
                {h}
              </span>
            ))}
          </div>
          <div className="ng-resumen">
            <b>Matemática con Andrea</b>
            <span>Viernes 15, 5:00 p. m.</span>
          </div>
          <p className="ng-boton">Reservar</p>
        </>
      }
    >
      <Titulo titulo="Enero 2027" detalle="10 clases esta semana">
        <span className="ng-flechas">
          <ChevronLeft />
          <ChevronRight />
        </span>
        <span className="ng-boton">
          <Plus />
          Nueva clase
        </span>
      </Titulo>
      <div className="ng-agenda">
        <div className="ng-reloj">
          {["3 pm", "4 pm", "5 pm", "6 pm", "7 pm"].map((h) => (
            <span key={h}>{h}</span>
          ))}
        </div>
        {SEMANA.map(({ dia, n, clases, libres }, c) => (
          <div key={dia} className="ng-dia">
            <p className={n === 15 ? "ng-hoy" : ""}>
              {dia} <b>{n}</b>
            </p>
            <div>
              {libres.map((f) => (
                <span
                  key={f}
                  className="ng-libre"
                  style={{ gridRow: `${f + 1} / span 1` }}
                >
                  Libre
                </span>
              ))}
              {clases.map(([f, alto, quien, tema, color]) => (
                <span
                  key={f}
                  className={`ng-clase ng-c${color} lz-aparece`}
                  style={{
                    gridRow: `${f + 1} / span ${alto}`,
                    ...d(color === 4 ? 1.5 : 0.3 + c * 0.12 + f * 0.05),
                  }}
                >
                  <b>{quien}</b>
                  {tema}
                </span>
              ))}
            </div>
          </div>
        ))}
        <p className="ng-aviso lz-sube" style={d(1.9)}>
          <span>
            <Bell />
          </span>
          Renata reservó el viernes a las 5 p. m.
        </p>
      </div>
    </Sistema>
  );
}

// ------------------------------------------------------------------ Bodega

const POR_HORA = [
  ["8", 34],
  ["10", 52],
  ["12", 78],
  ["2", 46],
  ["4", 40],
  ["6", 100],
  ["8", 66],
] as const;

const PAGOS = [
  ["Efectivo", "214.40", 44],
  ["Yape", "196.00", 40],
  ["Tarjeta", "76.00", 16],
] as const;

const VENTAS = [
  ["7:42", "Arroz, leche y huevos", "Yape", "30.50"],
  ["7:35", "Pan y mantequilla", "Efectivo", "9.20"],
  ["7:21", "Gaseosa y galletas", "Efectivo", "11.00"],
];

function Bodega() {
  return (
    <Sistema
      tema="bodega"
      nombre="Bodega Don Lucho"
      direccion="bodega-don-lucho.netlify.app"
      icono={Store}
      menu={[
        [House, "Hoy"],
        [ClipboardList, "Ventas"],
        [Package, "Productos"],
      ]}
      celular={
        <>
          <p className="ng-cab">
            <ChevronLeft />
            Nueva venta
          </p>
          <div className="ng-cuenta">
            {[
              ["2", "Arroz, 1 kg", "9.00"],
              ["3", "Leche en tarro", "12.60"],
              ["1", "Huevos, 1 kg", "8.90"],
            ].map(([cant, que, monto], i) => (
              <p key={que} className="lz-sube" style={d(0.9 + i * 0.25)}>
                <i>{cant}</i>
                <span>{que}</span>
                <b>{monto}</b>
              </p>
            ))}
          </div>
          <div className="ng-pago">
            <span>Efectivo</span>
            <span className="ng-si">Yape</span>
          </div>
          <p className="ng-suma">
            Total
            <b>S/ 30.50</b>
          </p>
          <p className="ng-boton">Cobrar</p>
        </>
      }
    >
      <Titulo titulo="Ventas de hoy" detalle="Sábado 16 de enero">
        <span className="ng-boton">
          <Check />
          Cerrar caja
        </span>
      </Titulo>
      <div className="ng-cifras">
        <div>
          <p className="ng-gris">Vendido hoy</p>
          <p>S/ 486.40</p>
        </div>
        <div>
          <p className="ng-gris">Ventas</p>
          <p>38</p>
        </div>
        <div>
          <p className="ng-gris">Promedio</p>
          <p>S/ 12.80</p>
        </div>
      </div>
      <div className="ng-paneles">
        <div className="ng-tarjeta">
          <p className="ng-rotulo">Ventas por hora</p>
          <div className="ng-barras">
            {POR_HORA.map(([hora, alto], i) => (
              <span key={i}>
                <i
                  className={`ng-crece ${alto === 100 ? "ng-tope" : ""}`}
                  style={{ height: `${alto}%`, ...d(0.4 + i * 0.08) }}
                />
                {hora}
              </span>
            ))}
          </div>
        </div>
        <div className="ng-tarjeta ng-pagos">
          <p className="ng-rotulo">Cómo pagaron</p>
          <div className="ng-franja">
            {PAGOS.map(([que, , parte]) => (
              <i key={que} style={{ width: `${parte}%` }} />
            ))}
          </div>
          {PAGOS.map(([que, monto]) => (
            <p key={que}>
              <i />
              {que}
              <b>S/ {monto}</b>
            </p>
          ))}
        </div>
      </div>
      <div className="ng-tarjeta ng-tabla">
        {VENTAS.map(([hora, que, como, monto], i) => (
          <p
            key={hora}
            className={i === 0 ? "ng-nueva lz-sube" : ""}
            style={i === 0 ? d(1.9) : undefined}
          >
            <span className="ng-gris">{hora}</span>
            <b>{que}</b>
            <em>{como}</em>
            <b>S/ {monto}</b>
          </p>
        ))}
      </div>
    </Sistema>
  );
}

// ---------------------------------------------------------------- Alquiler

const HERRAMIENTAS_RUIZ = [
  { foto: taladro, nombre: "Taladro percutor", precio: 25, vuelve: null },
  { foto: sierra, nombre: "Sierra circular", precio: 30, vuelve: "lun 18" },
  { foto: mezcladora, nombre: "Mezcladora", precio: 90, vuelve: null },
  { foto: amoladora, nombre: "Amoladora", precio: 20, vuelve: null },
  { foto: hidrolavadora, nombre: "Hidrolavadora", precio: 45, vuelve: null },
  { foto: escalera, nombre: "Escalera", precio: 15, vuelve: "mar 19" },
];

function Alquiler() {
  return (
    <Sistema
      tema="alquiler"
      nombre="Alquileres Ruiz"
      direccion="alquileres-ruiz.netlify.app"
      icono={Wrench}
      menu={[
        [Wrench, "Catálogo"],
        [CalendarCheck, "Reservas"],
        [Users, "Clientes"],
      ]}
      celular={
        <>
          <span className="ng-ficha-foto">
            <Foto src={taladro} sizes="220px" />
          </span>
          <p className="ng-ficha-nombre">Taladro percutor</p>
          <p className="ng-gris">S/ 25 al día</p>
          <div className="ng-tramo">
            <span>
              Recoges
              <b>Vie 15</b>
            </span>
            <span>
              Devuelves
              <b>Dom 17</b>
            </span>
          </div>
          <p className="ng-suma">
            3 días
            <b>S/ 75</b>
          </p>
          <p className="ng-boton">Reservar</p>
        </>
      }
    >
      <div className="ng-titulo ng-buscador">
        <p>
          <Search />
          Buscar herramienta
        </p>
        <span className="ng-si">Todas</span>
        <span>Libres</span>
        <span>En uso</span>
      </div>
      <div className="ng-catalogo">
        {HERRAMIENTAS_RUIZ.map((h, i) => (
          <div key={h.nombre} className="lz-sube" style={d(0.3 + i * 0.1)}>
            <span className="ng-foto">
              <Foto src={h.foto} />
            </span>
            <p>{h.nombre}</p>
            <p className="ng-precio">
              <b>S/ {h.precio}</b> al día
            </p>
            <span className={`ng-estado ${h.vuelve ? "ng-ocupada" : ""}`}>
              {h.vuelve ? `Vuelve ${h.vuelve}` : "Libre"}
            </span>
          </div>
        ))}
      </div>
    </Sistema>
  );
}

// ------------------------------------------------------------- Veterinaria

const CITAS = [
  { foto: michi, nombre: "Michi", hora: "9:00", motivo: "Control" },
  { foto: luna, nombre: "Luna", hora: "10:00", motivo: "Vacuna" },
  { foto: rocco, nombre: "Rocco", hora: "11:30", motivo: "Primera cita" },
  { foto: nube, nombre: "Nube", hora: "4:00", motivo: "Baño y corte" },
];

function Veterinaria() {
  return (
    <Sistema
      tema="vet"
      nombre="Veterinaria Huellitas"
      direccion="veterinaria-huellitas.netlify.app"
      icono={PawPrint}
      menu={[
        [CalendarDays, "Citas"],
        [PawPrint, "Mascotas"],
        [Syringe, "Vacunas"],
      ]}
      celular={
        <div className="ng-confirmada">
          <span className="ng-visto lz-aparece" style={d(1.2)}>
            <Check />
          </span>
          <p>Cita confirmada</p>
          <Foto src={luna} className="ng-redonda" />
          <b>Luna</b>
          <span className="ng-gris">Vacuna anual</span>
          <div className="ng-resumen">
            <b>Viernes 15</b>
            <span>10:00 a. m.</span>
          </div>
        </div>
      }
    >
      <Titulo titulo="Citas de hoy" detalle="Viernes 15 de enero">
        <span className="ng-boton">
          <Plus />
          Nueva cita
        </span>
      </Titulo>
      <div className="ng-clinica">
        <div className="ng-citas">
          {CITAS.map((c, i) => (
            <div
              key={c.nombre}
              className={`lz-sube ${c.nombre === "Luna" ? "ng-elegida" : ""}`}
              style={d(0.3 + i * 0.12)}
            >
              <Foto src={c.foto} className="ng-redonda" sizes="80px" />
              <p>
                <b>{c.nombre}</b>
                <span className="ng-gris">{c.motivo}</span>
              </p>
              <span>{c.hora}</span>
            </div>
          ))}
        </div>
        <div className="ng-tarjeta ng-historia">
          <div className="ng-retrato">
            <Foto src={luna} sizes="320px" />
            <p>
              <b>Luna</b>
              Golden retriever, 3 años
            </p>
          </div>
          <div className="ng-peso">
            <p>
              <span className="ng-gris">Peso</span>
              <b>28.4 kg</b>
            </p>
            <svg viewBox="0 0 100 30" fill="none">
              <path
                d="M2 26C14 25 18 21 30 19s18-1 28-6 14-3 22-5 10-4 17-4V30H2z"
                fill="currentColor"
                fillOpacity="0.14"
              />
              <path
                className="lz-trazo"
                style={d(0.8, { "--t": "1.2s" })}
                pathLength={1}
                d="M2 26C14 25 18 21 30 19s18-1 28-6 14-3 22-5 10-4 17-4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="ng-vacunas">
            {[
              ["Rabia", "Al día"],
              ["Séxtuple", "Hoy"],
              ["Antipulgas", "20 ene"],
            ].map(([que, cuando], i) => (
              <p key={que}>
                {que}
                <span className={`ng-v${i}`}>{cuando}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </Sistema>
  );
}

const NEGOCIOS = [Profesora, Bodega, Alquiler, Veterinaria];

/** El sistema de un negocio pequeño, terminado y en uso. */
export function Negocio({ indice }: { indice: number }) {
  const Pantalla = NEGOCIOS[indice % NEGOCIOS.length];
  return (
    <AlVer>
      <Pantalla />
    </AlVer>
  );
}
