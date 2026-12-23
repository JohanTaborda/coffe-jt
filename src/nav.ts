import type { Content } from './data/content';
import { scrollToSection } from './lib/scroll';

/** Por debajo de este ancho la navegación va tras el botón hamburguesa. */
const DESKTOP_QUERY = '(min-width: 768px)';

/**
 * Menú hamburguesa y enlaces internos.
 * Los listeners van sobre los elementos renderizados (nunca en document ni window),
 * así no se acumulan si la página se vuelve a montar.
 */
export function initNavigation(ui: Content['ui']): void {
  const header = document.querySelector<HTMLElement>('header');
  const toggle = header?.querySelector<HTMLButtonElement>('.nav-toggle');
  const panel = toggle ? document.getElementById(toggle.getAttribute('aria-controls') ?? '') : null;
  if (!header || !toggle || !panel) return;

  // Con el menú abierto, lo que queda detrás no debe recibir foco.
  const behind = [
    document.querySelector('.skip-link'),
    document.querySelector('main'),
    document.querySelector('footer'),
  ].filter((node): node is Element => node !== null);

  const desktop = window.matchMedia(DESKTOP_QUERY);
  let open = false;

  const setOpen = (next: boolean): void => {
    open = next;
    toggle.setAttribute('aria-expanded', String(next));
    toggle.setAttribute('aria-label', next ? ui.menuCloseLabel : ui.menuOpenLabel);
    toggle.classList.toggle('is-open', next);
    // En escritorio el panel es la barra de enlaces y nunca se oculta.
    panel.hidden = !next && !desktop.matches;
    behind.forEach((node) => node.toggleAttribute('inert', next));
  };

  setOpen(false);

  toggle.addEventListener('click', () => setOpen(!open));

  header.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && open) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Al cruzar el punto de quiebre en cualquier sentido el menú se reinicia.
  desktop.addEventListener('change', () => setOpen(false));

  // Enlaces internos: desplazamiento controlado (suave o instantáneo según la preferencia).
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]:not(.skip-link)').forEach((link) => {
    link.addEventListener('click', (event) => {
      const id = link.getAttribute('href')?.slice(1);
      if (!id || !document.getElementById(id)) return;
      event.preventDefault();
      if (open) setOpen(false);
      scrollToSection(id);
    });
  });
}
