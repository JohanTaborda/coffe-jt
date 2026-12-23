import type { Content } from '../data/content';
import { el, requireById } from '../lib/dom';

/** Encabezado: marca, botón hamburguesa y navegación a las secciones. */
export function renderHeader(content: Content): void {
  const header = requireById('site-header');

  const brand = el('a', { class: 'brand', href: '#inicio' }, content.site.name);

  const toggle = el(
    'button',
    {
      class: 'nav-toggle',
      type: 'button',
      'aria-expanded': 'false',
      'aria-controls': 'nav-panel',
      'aria-label': content.ui.menuOpenLabel,
    },
    el('span', { class: 'nav-toggle__bar', 'aria-hidden': 'true' }),
    el('span', { class: 'nav-toggle__bar', 'aria-hidden': 'true' }),
    el('span', { class: 'nav-toggle__bar', 'aria-hidden': 'true' }),
  );

  const list = el(
    'ul',
    { class: 'nav-list', id: 'nav-panel' },
    ...content.nav.map((item) =>
      el('li', {}, el('a', { class: 'nav-link', href: `#${item.id}` }, item.label)),
    ),
  );

  header.replaceChildren(
    brand,
    toggle,
    el('nav', { class: 'site-nav', 'aria-label': content.ui.navLabel }, list),
  );
}
