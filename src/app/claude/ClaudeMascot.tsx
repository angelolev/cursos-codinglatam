"use client";
import { useEffect, useRef } from "react";

// El muñeco pixelado de Claude acompaña el scroll: camina por el borde
// inferior de la pantalla de izquierda a derecha según cuánto se ha leído
// de la página, salta mientras hay scroll y parpadea cuando se queda
// quieto. En mobile camina sobre la barra fija de precio.
// Se puede arrastrar a cualquier parte de la pantalla (mouse o dedo): al
// soltarlo espera un momento y vuelve solo, de forma suave, a su lugar en
// el borde inferior. Un clic sin arrastrar lo hace saltar.
// Es decorativo (aria-hidden) y sin animaciones propias si el sistema pide
// reducir el movimiento.

// Cuadrícula de 16 × 18: el logo (filas 2 a 15) más un gorro de Navidad
// que sobresale por arriba hasta la fila -2.
function ClaudePixel({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 -2 16 18"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden
    >
      <g fill="#D87757">
        <rect x="0" y="2" width="2" height="4" className="clawd-arm-l" />
        <rect x="14" y="2" width="2" height="4" className="clawd-arm-r" />
        <rect x="2" y="6" width="12" height="8" />
        <rect x="3" y="14" width="1" height="2" className="clawd-leg-a" />
        <rect x="5" y="14" width="1" height="2" className="clawd-leg-b" />
        <rect x="10" y="14" width="1" height="2" className="clawd-leg-a" />
        <rect x="12" y="14" width="1" height="2" className="clawd-leg-b" />
      </g>
      <g fill="#000" className="clawd-eyes">
        <rect x="4" y="8" width="1" height="2" />
        <rect x="11" y="8" width="1" height="2" />
      </g>
      {/* Gorro de Navidad */}
      <g className="clawd-hat">
        <g fill="#D42F3A">
          <rect x="3" y="4" width="10" height="1" />
          <rect x="4" y="3" width="8" height="1" />
          <rect x="5" y="2" width="6" height="1" />
          <rect x="7" y="1" width="4" height="1" />
          <rect x="9" y="0" width="3" height="1" />
          <rect x="11" y="-1" width="2" height="1" />
        </g>
        <g fill="#A3202C">
          <rect x="11" y="4" width="2" height="1" />
          <rect x="10" y="3" width="2" height="1" />
          <rect x="9" y="2" width="2" height="1" />
          <rect x="10" y="1" width="1" height="1" />
        </g>
        <rect x="2" y="5" width="12" height="1" fill="#F5F1EA" />
        <rect x="13" y="-2" width="2" height="2" fill="#F5F1EA" className="clawd-pompom" />
      </g>
    </svg>
  );
}

const MARGIN = 16;
// Espacio que se deja a la derecha para no chocar con el botón flotante de
// WhatsApp.
const RIGHT_GAP = 110;
// Suavizado por frame: siguiendo el scroll, arrastrado y volviendo a casa.
const EASE_FOLLOW = 0.12;
const EASE_DRAG = 0.35;
const EASE_RETURN = 0.03;
// Pausa después de soltarlo antes de que empiece a volver.
const RETURN_DELAY_MS = 600;
// Movimiento mínimo (px) para considerar que fue un arrastre y no un clic.
const DRAG_THRESHOLD = 4;

type Mode = "follow" | "drag" | "return";

export function ClaudeMascot() {
  const rootRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const body = bodyRef.current;
    if (!root || !body) return;

    // Posición actual y destino (esquina superior izquierda, en px de
    // pantalla), inclinación y estado.
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let tilt = 0;
    let mode: Mode = "follow";
    let frame = 0;
    let lastScroll = window.scrollY;
    let stopTimer: ReturnType<typeof setTimeout> | undefined;
    let returnTimer: ReturnType<typeof setTimeout> | undefined;
    let jumpTimer: ReturnType<typeof setTimeout> | undefined;

    // Arrastre
    let pointerId: number | null = null;
    let grabX = 0;
    let grabY = 0;
    let startX = 0;
    let startY = 0;
    let dragged = false;
    let lastPointerX = 0;

    const setMoving = (moving: boolean) => {
      body.dataset.moving = moving ? "true" : "false";
    };

    // Lugar "en casa": borde inferior, avanzando con el progreso de lectura.
    const home = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      const w = body.offsetWidth;
      const h = body.offsetHeight;
      // En mobile se para sobre la barra fija de precio (oculta desde xl).
      const bar = document.getElementById("mobile-price-bar");
      const barH = bar?.offsetHeight ?? 0;
      return {
        x:
          MARGIN +
          progress * Math.max(0, window.innerWidth - w - MARGIN - RIGHT_GAP),
        y: window.innerHeight - barH - 6 - h,
      };
    };

    const render = () => {
      root.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${tilt.toFixed(1)}deg)`;
    };

    const tick = () => {
      // Siguiendo el scroll o volviendo, el destino es "casa" (se recalcula
      // en cada frame por si hay scroll mientras vuelve).
      if (mode === "follow" || mode === "return") {
        const h = home();
        tx = h.x;
        ty = h.y;
      }
      const ease =
        mode === "drag" ? EASE_DRAG : mode === "return" ? EASE_RETURN : EASE_FOLLOW;
      const dx = tx - x;
      x += dx * ease;
      y += (ty - y) * ease;
      // Se inclina hacia donde se mueve y se endereza de a poco.
      const lean = Math.max(-14, Math.min(14, dx * 0.15));
      tilt += (lean - tilt) * 0.2;
      render();

      const settled =
        Math.abs(tx - x) < 0.3 && Math.abs(ty - y) < 0.3 && Math.abs(tilt) < 0.2;
      if (mode === "return" && settled) {
        mode = "follow";
        setMoving(false);
      }
      if (settled && mode === "follow") {
        frame = 0;
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (mode !== "follow") return;
      const delta = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      tilt = Math.max(-8, Math.min(8, delta * 0.4));
      setMoving(true);
      clearTimeout(stopTimer);
      stopTimer = setTimeout(() => setMoving(false), 180);
      wake();
    };

    const onResize = () => {
      if (mode === "follow") wake();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      e.preventDefault();
      pointerId = e.pointerId;
      try {
        body.setPointerCapture(e.pointerId);
      } catch {
        // Puntero ya liberado: el arrastre sigue funcionando sin captura.
      }
      clearTimeout(returnTimer);
      grabX = e.clientX - x;
      grabY = e.clientY - y;
      startX = e.clientX;
      startY = e.clientY;
      lastPointerX = e.clientX;
      dragged = false;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return;
      if (
        !dragged &&
        Math.hypot(e.clientX - startX, e.clientY - startY) < DRAG_THRESHOLD
      ) {
        return;
      }
      if (!dragged) {
        dragged = true;
        mode = "drag";
        body.dataset.state = "drag";
        setMoving(false);
      }
      const w = body.offsetWidth;
      const h = body.offsetHeight;
      tx = Math.min(window.innerWidth - w, Math.max(0, e.clientX - grabX));
      ty = Math.min(window.innerHeight - h, Math.max(0, e.clientY - grabY));
      tilt += (e.clientX - lastPointerX) * 0.5;
      tilt = Math.max(-20, Math.min(20, tilt));
      lastPointerX = e.clientX;
      wake();
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return;
      pointerId = null;
      if (body.hasPointerCapture(e.pointerId)) {
        body.releasePointerCapture(e.pointerId);
      }
      if (!dragged) {
        // Clic: un salto alegre en el lugar.
        body.dataset.state = "jump";
        clearTimeout(jumpTimer);
        jumpTimer = setTimeout(() => {
          if (body.dataset.state === "jump") body.dataset.state = "idle";
        }, 600);
        return;
      }
      body.dataset.state = "idle";
      // Se queda un momento donde lo soltaron y luego vuelve caminando.
      returnTimer = setTimeout(() => {
        mode = "return";
        setMoving(true);
        wake();
      }, RETURN_DELAY_MS);
    };

    const h = home();
    x = tx = h.x;
    y = ty = h.y;
    render();
    root.style.opacity = "1";

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    body.addEventListener("pointerdown", onPointerDown);
    body.addEventListener("pointermove", onPointerMove);
    body.addEventListener("pointerup", onPointerUp);
    body.addEventListener("pointercancel", onPointerUp);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      body.removeEventListener("pointerdown", onPointerDown);
      body.removeEventListener("pointermove", onPointerMove);
      body.removeEventListener("pointerup", onPointerUp);
      body.removeEventListener("pointercancel", onPointerUp);
      cancelAnimationFrame(frame);
      clearTimeout(stopTimer);
      clearTimeout(returnTimer);
      clearTimeout(jumpTimer);
      mode = "follow";
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-40 opacity-0 transition-opacity duration-500"
    >
      <div
        ref={bodyRef}
        data-moving="false"
        data-state="idle"
        title="¡Arrástrame!"
        className="clawd pointer-events-auto h-14 w-[50px] cursor-grab touch-none select-none active:cursor-grabbing sm:h-[72px] sm:w-16"
      >
        <ClaudePixel className="h-full w-full drop-shadow-[0_4px_10px_rgba(216,119,87,0.35)]" />
      </div>
      <style>{`
        .clawd .clawd-eyes { transform-box: fill-box; transform-origin: center; }
        .clawd rect { transform-box: fill-box; }
        @media (prefers-reduced-motion: no-preference) {
          .clawd .clawd-eyes { animation: clawd-blink 4.5s infinite; }
          .clawd[data-moving="true"] { animation: clawd-hop 0.36s ease-in-out infinite; }
          .clawd[data-moving="true"] .clawd-leg-a { animation: clawd-step 0.18s steps(1) infinite; }
          .clawd[data-moving="true"] .clawd-leg-b { animation: clawd-step 0.18s steps(1) infinite reverse; }
          .clawd[data-moving="true"] .clawd-arm-l,
          .clawd[data-moving="true"] .clawd-arm-r { animation: clawd-arms 0.36s steps(2) infinite; }
          .clawd[data-state="drag"] .clawd-leg-a { animation: clawd-step 0.12s steps(1) infinite; }
          .clawd[data-state="drag"] .clawd-leg-b { animation: clawd-step 0.12s steps(1) infinite reverse; }
          .clawd[data-state="drag"] .clawd-arm-l,
          .clawd[data-state="drag"] .clawd-arm-r { animation: clawd-arms 0.24s steps(2) infinite; }
          .clawd[data-state="drag"] .clawd-eyes { animation: none; transform: scaleY(0.5); }
          .clawd[data-moving="true"] .clawd-pompom,
          .clawd[data-state="drag"] .clawd-pompom { animation: clawd-pompom 0.36s steps(2) infinite; }
          .clawd[data-state="jump"] { animation: clawd-jump 0.55s cubic-bezier(.3,.7,.4,1); }
        }
        @keyframes clawd-hop {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-9px); }
        }
        @keyframes clawd-jump {
          0%, 100% { transform: translateY(0) scale(1, 1); }
          15% { transform: translateY(0) scale(1.1, 0.85); }
          50% { transform: translateY(-28px) scale(0.95, 1.08); }
          85% { transform: translateY(0) scale(1.08, 0.9); }
        }
        @keyframes clawd-step {
          0% { transform: translateY(0); }
          50% { transform: translateY(-50%); }
        }
        @keyframes clawd-arms {
          0% { transform: translateY(0); }
          50% { transform: translateY(-25%); }
        }
        @keyframes clawd-pompom {
          0% { transform: translate(0, 0); }
          50% { transform: translate(-25%, 25%); }
        }
        @keyframes clawd-blink {
          0%, 92%, 100% { transform: scaleY(1); }
          95% { transform: scaleY(0.15); }
        }
      `}</style>
    </div>
  );
}
