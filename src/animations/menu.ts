import { gsap } from './gsap';

/** Retraso entre una tarjeta y la siguiente (segundos). */
const STAGGER = 0.08;

/** Menú: las tarjetas de cada grupo entran escalonadas al llegar a la vista. */
export function initMenu(): void {
  document.querySelectorAll<HTMLElement>('#menu ul').forEach((group) => {
    const cards = Array.from(group.querySelectorAll<HTMLElement>(':scope > li'));
    if (cards.length === 0) return;

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: group,
        start: 'top 85%',
        // Fin explícito: ver animations/story.ts.
        end: () => `+=${window.innerHeight}`,
        once: true,
      },
    });

    // Cada tarjeta empieza STAGGER segundos después de la anterior. Se posiciona cada
    // tween a mano (en vez de `stagger`) para que el inicio de cada tarjeta sea distinto
    // y consultable por separado.
    cards.forEach((card, i) => {
      timeline.from(
        card,
        { opacity: 0, y: 28, duration: 0.6, ease: 'power2.out', clearProps: 'opacity,transform' },
        i * STAGGER,
      );
    });
  });
}
