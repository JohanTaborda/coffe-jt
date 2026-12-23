import { gsap } from './gsap';

/** Nuestra historia: cada parte aparece una sola vez al entrar en la zona de activación. */
export function initStory(): void {
  document.querySelectorAll<HTMLElement>('#historia .story__part').forEach((part) => {
    gsap.from(part, {
      opacity: 0,
      y: 32,
      duration: 0.7,
      ease: 'power2.out',
      clearProps: 'opacity,transform',
      scrollTrigger: {
        trigger: part,
        start: 'top 85%',
        // Fin explícito: el trigger se activa al entrar (start) y solo se descarta
        // cuando ya se pasó una pantalla más; sin esto se descartaría al crearse
        // si el trigger ya está por encima del punto final.
        end: () => `+=${window.innerHeight}`,
        once: true,
      },
    });
  });
}
