import { activateScrollTrigger, deactivateScrollTrigger, gsap } from './gsap';
import { initIntro } from './intro';
import { initMenu } from './menu';
import { initProcess } from './process';
import { initStory } from './story';

/**
 * Crea todas las animaciones dentro de gsap.matchMedia: con reduced motion no
 * se crea nada (ni siquiera se activa ScrollTrigger), y si la preferencia cambia
 * con la página abierta GSAP revierte todo (tweens, ScrollTrigger, pin y estilos
 * en línea) o lo vuelve a crear sin duplicar.
 */
export function initAnimations(): void {
  const mm = gsap.matchMedia();
  mm.add({ motion: '(prefers-reduced-motion: no-preference)' }, () => {
    // Se activa dentro del contexto: sus temporizadores internos se limpian al revertir.
    activateScrollTrigger();
    initIntro();
    initStory();
    const cleanupProcess = initProcess();
    initMenu();
    return () => {
      if (cleanupProcess) cleanupProcess();
      deactivateScrollTrigger();
    };
  });
}
