import type { Content } from '../data/content';
import { el, requireById } from '../lib/dom';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { illustration } from '../illustrations';

/** Visítanos: horario, dirección y enlace seguro a WhatsApp. */
export function renderVisit(content: Content): void {
  const section = requireById('visitanos');
  section.classList.add('section', 'section--light', 'visit');
  const { visit, ui } = content;

  const schedule = el(
    'dl',
    { class: 'schedule' },
    ...visit.schedule.map((row) =>
      el('div', { class: 'schedule__row' }, el('dt', {}, row.days), el('dd', {}, row.hours)),
    ),
  );

  const address = el(
    'address',
    { class: 'address' },
    ...visit.address.lines.map((line) => el('span', { class: 'address__line' }, line)),
  );

  const { whatsapp } = visit;
  const link = el(
    'a',
    {
      class: 'btn btn--whatsapp',
      href: buildWhatsAppUrl(whatsapp.number, whatsapp.message),
      target: '_blank',
      rel: 'noopener noreferrer',
      'aria-label': `${whatsapp.label}, ${whatsapp.displayNumber} ${ui.newTabHint}`,
    },
    illustration('whatsapp'),
    el('span', { class: 'btn__label' }, whatsapp.label),
    el('span', { class: 'btn__detail' }, whatsapp.displayNumber),
  );

  section.replaceChildren(
    el(
      'div',
      { class: 'container' },
      el('h2', { id: 'visitanos-titulo' }, visit.heading),
      el(
        'div',
        { class: 'visit__grid' },
        el('div', { class: 'visit__col' }, el('h3', {}, visit.scheduleHeading), schedule),
        el(
          'div',
          { class: 'visit__col' },
          el('h3', {}, visit.addressHeading),
          address,
          visit.address.note ? el('p', { class: 'visit__note' }, visit.address.note) : null,
        ),
      ),
      el('div', { class: 'visit__action' }, link),
    ),
  );
}
