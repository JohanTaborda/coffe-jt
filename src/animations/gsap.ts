import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let registered = false;
let active = false;

/**
 * Activa ScrollTrigger solo mientras hay animaciones. Se registra una única vez
 * (único lugar donde se registra el plugin; el resto del código importa de aquí) y,
 * si se desactivó antes, se vuelve a habilitar. Así, con reduced motion no queda
 * ningún temporizador ni escucha de ScrollTrigger en la página.
 */
export function activateScrollTrigger(): void {
  if (active) return;
  active = true;
  if (registered) {
    ScrollTrigger.enable();
    return;
  }
  registered = true;
  gsap.registerPlugin(ScrollTrigger);
}

/** Libera los temporizadores y escuchas de ScrollTrigger cuando se apagan las animaciones. */
export function deactivateScrollTrigger(): void {
  if (!active) return;
  active = false;
  ScrollTrigger.disable();
}

export { gsap, ScrollTrigger };
