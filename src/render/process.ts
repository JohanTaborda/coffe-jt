import type { Content } from '../data/content';
import { el, requireById } from '../lib/dom';
import { illustration } from '../illustrations';

/**
 * Del grano a la taza. El estado base apila los cuatro pasos (visibles); la
 * superposición y el pin los aplica solo el código de animación.
 */
export function renderProcess(content: Content): void {
  const section = requireById('proceso');
  section.classList.add('section', 'proceso');
  const { process } = content;

  const progress = el(
    'div',
    { class: 'proceso__progress', 'aria-hidden': 'true' },
    el('div', { class: 'proceso__track' }, el('span', { class: 'proceso__fill' })),
    el(
      'div',
      { class: 'proceso__marks' },
      ...process.steps.map((_, i) =>
        el('span', { class: i === 0 ? 'proceso__mark is-active' : 'proceso__mark' }, String(i + 1)),
      ),
    ),
  );

  const steps = el(
    'ol',
    { class: 'proceso__steps' },
    ...process.steps.map((step, i) =>
      el(
        'li',
        { class: 'proceso__step', 'data-step': step.id },
        el('div', { class: 'proceso__art' }, illustration(step.id)),
        el(
          'div',
          { class: 'proceso__body' },
          el('span', { class: 'proceso__number', 'aria-hidden': 'true' }, String(i + 1).padStart(2, '0')),
          el('h3', { class: 'proceso__step-title' }, step.title),
          el('p', { class: 'proceso__step-text' }, step.text),
        ),
      ),
    ),
  );

  section.replaceChildren(
    el(
      'div',
      { class: 'container' },
      el(
        'div',
        { class: 'proceso__header' },
        el('h2', { id: 'proceso-titulo' }, process.heading),
        el('p', { class: 'proceso__intro' }, process.intro),
        progress,
      ),
      steps,
    ),
  );
}
