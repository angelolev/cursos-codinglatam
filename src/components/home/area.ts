// Lo elegido en "¿A qué equipo quieres capacitar?" llega ya marcado al
// cotizador, que escucha este evento.
export const EVENTO_COTIZAR = "hm-cotizar";

export interface Inicio {
  area?: string;
  formato: string;
}

let areaNegocio = "Ventas";

export function recordarArea(area: string) {
  areaNegocio = area;
}

export function cotizar({ area = areaNegocio, formato }: Inicio) {
  window.dispatchEvent(
    new CustomEvent(EVENTO_COTIZAR, { detail: { area, formato } }),
  );
}
