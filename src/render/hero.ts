import type { Content } from '../data/content';
import { el, requireById } from '../lib/dom';
import { illustration } from '../illustrations';

/** Inicio: h1, frase, botón hacia el menú e ilustración de la taza. */
export function renderHero(content: Content): void {
  const section = requireById('inicio');
  section.classList.add('hero');
  const { hero } = content;

  section.replaceChildren(
    el(
      'div',
      { class: 'container hero__inner' },
      el(
        'div',
        { class: 'hero__text' },
        el('h1', { class: 'hero__title', id: 'inicio-titulo' }, hero.title),
        el('p', { class: 'hero__tagline' }, hero.tagline),
        el('a', { class: 'btn btn--primary hero__cta', href: `#${hero.cta.targetId}` }, hero.cta.label),
      ),
      el('div', { class: 'hero__art' }, illustration('hero')),
    ),
  );
}
