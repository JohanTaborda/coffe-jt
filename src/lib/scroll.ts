import { prefersReducedMotion } from './motion';

/**
 * Baja a una sección. Suave con movimiento permitido e instantáneo con
 * reduced motion (la preferencia se evalúa en cada clic). Deja la URL en
 * #id y mueve el foco a la sección para que Tab continúe desde ahí.
 */
export function scrollToSection(id: string): void {
  const target = document.getElementById(id);
  if (!target) return;
  const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';
  target.scrollIntoView({ behavior, block: 'start' });
  if (window.location.hash !== `#${id}`) {
    window.history.pushState(null, '', `#${id}`);
  }
  target.focus({ preventScroll: true });
}
