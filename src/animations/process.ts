import { gsap } from './gsap';

/** Pausa inicial dentro de cada tramo: el paso queda quieto antes de dar paso al siguiente. */
const HOLD = 0.3;

/**
 * Del grano a la taza: la sección se fija (pin) y los pasos se revelan uno tras
 * otro mientras se hace scroll. Devuelve la limpieza que deshace los cambios de
 * clase y de estilo al revertir.
 */
export function initProcess(): (() => void) | void {
  const section = document.getElementById('proceso');
  if (!section) return;

  const steps = Array.from(section.querySelectorAll<HTMLElement>('.proceso__steps > li'));
  if (steps.length < 2) return;

  const fill = section.querySelector<HTMLElement>('.proceso__fill');
  const marks = Array.from(section.querySelectorAll<HTMLElement>('.proceso__mark'));
  const last = steps.length - 1;

  const setActive = (index: number): void => {
    marks.forEach((mark, i) => mark.classList.toggle('is-active', i === index));
  };

  // La clase superpone los pasos y fija la altura a 100svh: solo existe mientras hay pin.
  section.classList.add('proceso--pin');

  const timeline = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: () => `+=${window.innerHeight * 3}`,
      pin: true,
      scrub: 0.6,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
    // El paso i queda activo cuando su revelado está casi completo.
    onUpdate: () => setActive(Math.min(last, Math.floor(timeline.time() + HOLD + 0.05))),
  });

  // El paso 1 ya está visible. El paso i entra en [i-1+HOLD, i] y el anterior sale por completo
  // (opacity 0): los pasos comparten celda y no tienen fondo, así que si el saliente se quedara
  // visible se superpondría con el activo y la sección sería ilegible.
  steps.forEach((step, i) => {
    if (i === 0) return;
    const at = i - 1 + HOLD;
    const duration = 1 - HOLD;
    timeline.fromTo(step, { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration, ease: 'power1.out' }, at);
    timeline.to(steps[i - 1], { opacity: 0, y: -16, duration, ease: 'power1.out' }, at);
  });

  if (fill) {
    timeline.fromTo(fill, { scaleX: 0.25 }, { scaleX: 1, duration: last }, 0);
  }

  return () => {
    section.classList.remove('proceso--pin');
    setActive(0);
    // Deja los pasos sin estilos en línea, también si la animación ya había avanzado.
    gsap.set([...steps, ...(fill ? [fill] : [])], { clearProps: 'opacity,transform' });
  };
}
