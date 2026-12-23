import type { Content } from '../data/content';
import { el, requireById } from '../lib/dom';

/** Nuestra historia: título y una parte de texto por párrafo. */
export function renderStory(content: Content): void {
  const section = requireById('historia');
  section.classList.add('section', 'section--light', 'story');

  section.replaceChildren(
    el(
      'div',
      { class: 'container story__inner' },
      el('h2', { id: 'historia-titulo' }, content.story.heading),
      el('span', { class: 'ornament', 'aria-hidden': 'true' }),
      ...content.story.paragraphs.map((text) => el('p', { class: 'story__part' }, text)),
    ),
  );
}
