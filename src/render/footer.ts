import type { Content } from '../data/content';
import { el, requireById } from '../lib/dom';

/** Pie de página. El año se calcula al renderizar, no se guarda en los datos. */
export function renderFooter(content: Content): void {
  const footer = requireById('site-footer');
  const year = new Date().getFullYear();

  const links = [
    ...content.footer.links.map((link) => ({ label: link.label, targetId: link.targetId })),
    { label: content.ui.backToTopLabel, targetId: 'inicio' },
  ];

  footer.replaceChildren(
    el(
      'div',
      { class: 'container footer__inner' },
      el(
        'div',
        { class: 'footer__brand' },
        el('p', { class: 'footer__name' }, content.site.name),
        el('p', { class: 'footer__text' }, content.footer.text),
      ),
      el(
        'ul',
        { class: 'footer__links' },
        ...links.map((link) =>
          el('li', {}, el('a', { class: 'footer__link', href: `#${link.targetId}` }, link.label)),
        ),
      ),
      el('p', { class: 'footer__legal' }, `© ${year} ${content.site.name}`),
    ),
  );
}
