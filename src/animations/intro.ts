import { gsap } from './gsap';

/** Animación de carga: título, frase y botón entran en secuencia (opacity + y). */
export function initIntro(): void {
  const targets = ['.hero__title', '.hero__tagline', '.hero__cta']
    .map((selector) => document.querySelector<HTMLElement>(selector))
    .filter((node): node is HTMLElement => node !== null);
  if (targets.length === 0) return;

  gsap.from(targets, {
    opacity: 0,
    y: 24,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power2.out',
    clearProps: 'opacity,transform',
  });
}
