import type { ProcessStepId } from '../data/content';

/**
 * Ilustraciones SVG propias. Son constantes del código (no vienen de los datos),
 * decorativas y ocultas para lectores de pantalla. Los colores salen de clases
 * CSS (src/styles/07-illustrations.css), no de valores fijos aquí.
 */

const hero = `
<svg class="illustration" viewBox="0 0 320 300" aria-hidden="true" focusable="false">
  <g class="ill-soft ill-gold">
    <ellipse cx="46" cy="70" rx="12" ry="8" transform="rotate(-30 46 70)"/>
    <path d="M36 74 C44 68 50 66 56 64"/>
    <ellipse cx="278" cy="96" rx="12" ry="8" transform="rotate(25 278 96)"/>
    <path d="M268 92 C276 94 282 96 288 100"/>
    <ellipse cx="270" cy="212" rx="10" ry="7" transform="rotate(-15 270 212)"/>
    <ellipse cx="56" cy="196" rx="10" ry="7" transform="rotate(35 56 196)"/>
  </g>
  <path class="ill-gold ill-steam" d="M132 118 C116 98 148 84 132 56"/>
  <path class="ill-gold ill-steam ill-steam--2" d="M162 112 C146 90 178 76 162 44"/>
  <path class="ill-gold ill-steam ill-steam--3" d="M192 118 C176 98 208 84 192 56"/>
  <path d="M80 150 H240 C240 210 210 245 160 245 C110 245 80 210 80 150 Z"/>
  <path d="M240 165 C276 160 282 206 234 212"/>
  <ellipse cx="160" cy="150" rx="80" ry="12"/>
  <ellipse class="ill-gold ill-fill ill-soft" cx="160" cy="150" rx="66" ry="8"/>
  <ellipse class="ill-gold" cx="160" cy="262" rx="112" ry="14"/>
  <path class="ill-gold ill-soft" d="M120 196 C140 206 180 206 200 196"/>
</svg>`;

const origen = `
<svg class="illustration" viewBox="0 0 240 240" aria-hidden="true" focusable="false">
  <path class="ill-soft" d="M16 192 L72 110 L104 156 L146 88 L224 192"/>
  <path d="M16 204 H224"/>
  <path d="M120 204 V66"/>
  <path d="M120 172 C90 172 74 152 72 132 C98 132 116 150 120 172 Z"/>
  <path d="M120 142 C150 142 166 122 168 102 C142 102 124 120 120 142 Z"/>
  <path d="M120 108 C96 108 84 92 82 76 C102 76 118 90 120 108 Z"/>
  <path d="M120 84 C140 84 150 72 152 60 C134 60 122 70 120 84 Z"/>
  <circle class="ill-gold ill-fill" cx="104" cy="186" r="7"/>
  <circle class="ill-gold ill-fill" cx="138" cy="164" r="7"/>
  <circle class="ill-gold ill-fill" cx="104" cy="122" r="6"/>
</svg>`;

const tostion = `
<svg class="illustration" viewBox="0 0 240 240" aria-hidden="true" focusable="false">
  <rect x="50" y="92" width="120" height="82" rx="16"/>
  <circle cx="110" cy="133" r="26"/>
  <path d="M80 92 L92 56 H138 L150 92"/>
  <path d="M70 174 L58 210 M150 174 L162 210"/>
  <ellipse class="ill-gold ill-fill" cx="104" cy="133" rx="8" ry="12" transform="rotate(-25 104 133)"/>
  <ellipse class="ill-gold ill-fill" cx="120" cy="136" rx="8" ry="12" transform="rotate(-25 120 136)"/>
  <path class="ill-gold" d="M110 210 C96 200 100 188 108 180 C108 190 118 192 114 180 C128 190 126 204 110 210 Z"/>
  <path d="M170 132 H196 L206 150"/>
  <circle class="ill-gold" cx="206" cy="150" r="5"/>
</svg>`;

const preparacion = `
<svg class="illustration" viewBox="0 0 240 240" aria-hidden="true" focusable="false">
  <path d="M56 62 H164 L132 118 H88 Z"/>
  <path d="M80 118 V132 H140 V118"/>
  <path class="ill-gold ill-fill" d="M110 146 C104 156 104 162 110 162 C116 162 116 156 110 146 Z"/>
  <path d="M70 176 H150 V214 Q150 224 140 224 H80 Q70 224 70 214 Z"/>
  <path class="ill-gold" d="M70 196 H150"/>
  <path d="M150 188 C172 188 172 212 150 212"/>
  <path class="ill-gold ill-soft" d="M90 90 H130"/>
</svg>`;

const servicio = `
<svg class="illustration" viewBox="0 0 240 240" aria-hidden="true" focusable="false">
  <path class="ill-gold ill-steam" d="M92 104 C82 90 102 80 92 62"/>
  <path class="ill-gold ill-steam ill-steam--2" d="M118 100 C108 86 128 76 118 56"/>
  <path class="ill-gold ill-steam ill-steam--3" d="M144 104 C134 90 154 80 144 62"/>
  <path d="M60 122 H176 C176 166 152 188 118 188 C84 188 60 166 60 122 Z"/>
  <path d="M176 134 C206 132 208 168 170 170"/>
  <ellipse cx="118" cy="122" rx="58" ry="9"/>
  <ellipse class="ill-gold" cx="118" cy="204" rx="86" ry="10"/>
  <ellipse class="ill-gold ill-fill ill-soft" cx="200" cy="204" rx="8" ry="5" transform="rotate(-15 200 204)"/>
</svg>`;

const whatsapp = `
<svg class="btn__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20Zm4.4-5.9c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.7-1.3.1-.1 0-.3 0-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.3.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/>
</svg>`;

export type IllustrationName = 'hero' | 'whatsapp' | ProcessStepId;

const markup: Record<IllustrationName, string> = {
  hero,
  whatsapp,
  origen,
  tostion,
  preparacion,
  servicio,
};

/** Crea el SVG de la ilustración pedida (siempre decorativo, aria-hidden). */
export function illustration(name: IllustrationName): SVGElement {
  const template = document.createElement('template');
  template.innerHTML = markup[name].trim();
  return template.content.firstElementChild as SVGElement;
}
