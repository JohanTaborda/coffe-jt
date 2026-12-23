import type { Content, MenuItem } from '../data/content';
import { el, requireById } from '../lib/dom';
import { formatPrice } from '../lib/format';

function renderCard(item: MenuItem): HTMLElement {
  return el(
    'li',
    { class: 'card' },
    el('h4', { class: 'card__name' }, item.name),
    el('p', { class: 'card__desc' }, item.description),
    el('p', { class: 'card__price' }, formatPrice(item.price)),
  );
}

/** Menú: un grupo por categoría y una tarjeta por producto, desde los datos. */
export function renderMenu(content: Content): void {
  const section = requireById('menu');
  section.classList.add('section', 'menu');

  // Un grupo sin productos no se pinta, para no dejar un encabezado huérfano.
  const groups = content.menu.groups
    .filter((group) => group.items.length > 0)
    .map((group) =>
      el(
        'div',
        { class: 'menu__group' },
        el('h3', { class: 'menu__group-title' }, group.title),
        el('ul', { class: 'menu__grid', 'data-group': group.id }, ...group.items.map(renderCard)),
      ),
    );

  section.replaceChildren(
    el('div', { class: 'container' }, el('h2', { id: 'menu-titulo' }, content.menu.heading), ...groups),
  );
}
