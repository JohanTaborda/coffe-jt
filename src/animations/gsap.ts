import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Único lugar donde se registra el plugin; el resto del código importa de aquí.
gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
