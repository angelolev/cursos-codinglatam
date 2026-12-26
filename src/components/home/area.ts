// El área elegida en "¿A qué equipo quieres capacitar?" llega ya marcada al
// cotizador, que escucha este evento.
export const EVENTO_AREA = "hm-area";

let areaNegocio = "Ventas";

export function avisarArea(area = areaNegocio) {
  window.dispatchEvent(new CustomEvent(EVENTO_AREA, { detail: area }));
}

export function recordarArea(area: string) {
  areaNegocio = area;
}
