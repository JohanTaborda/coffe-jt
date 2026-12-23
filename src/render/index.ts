import type { Content } from '../data/content';
import { el, requireById } from '../lib/dom';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { renderFooter } from './footer';
import { renderHeader } from './header';
import { renderHero } from './hero';
import { renderMenu } from './menu';
import { renderProcess } from './process';
import { renderStory } from './story';
import { renderVisit } from './visit';

/** Rellena index.html con el contenido. Todo el texto viene de `content`. */
export function renderPage(content: Content): void {
  const skip = document.querySelector('.skip-link');
  if (skip) skip.textContent = content.skipLinkLabel;

  renderHeader(content);
  renderHero(content);
  renderStory(content);
  renderProcess(content);
  renderMenu(content);
  renderVisit(content);
  renderFooter(content);
}

/** Mensaje de respaldo si el render falla: aviso, botón para recargar y WhatsApp si hay datos. */
export function renderFallback(content: Content): void {
  const main = requireById('contenido');
  const box = el(
    'div',
    { class: 'container fallback', role: 'alert' },
    el('p', {}, content.ui.fallbackMessage),
  );

  const reload = el('button', { class: 'btn btn--primary', type: 'button' }, content.ui.reloadLabel);
  reload.addEventListener('click', () => window.location.reload());
  box.append(reload);

  try {
    const { whatsapp } = content.visit;
    box.append(
      el(
        'a',
        {
          class: 'btn btn--whatsapp',
          href: buildWhatsAppUrl(whatsapp.number, whatsapp.message),
          target: '_blank',
          rel: 'noopener noreferrer',
          'aria-label': `${whatsapp.label} ${content.ui.newTabHint}`,
        },
        whatsapp.label,
      ),
    );
  } catch {
    // Sin datos de WhatsApp válidos, el mensaje y el botón de recarga bastan.
  }

  main.replaceChildren(box);
}
