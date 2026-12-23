import { describe, it, expect, afterEach } from 'vitest';
import { boot, teardown, $, $$, type Booted } from './helpers';

let b: Booted | undefined;
afterEach(() => {
  teardown(b);
  b = undefined;
});

function toggle(): HTMLButtonElement {
  return $('header button[aria-controls]') as HTMLButtonElement;
}

function press(el: Element, key: string) {
  el.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
}

describe('Menú hamburguesa (375 px)', () => {
  it('criterio 22: el botón abre el panel y actualiza aria-expanded', async () => {
    b = await boot({ width: 375, reduced: true });
    const btn = toggle();
    expect(btn.getAttribute('aria-expanded')).toBe('false');
    const panel = document.getElementById(btn.getAttribute('aria-controls')!);
    expect(panel).not.toBeNull();
    expect(panel!.querySelectorAll('a[href^="#"]').length).toBe(5);
    btn.click();
    expect(btn.getAttribute('aria-expanded')).toBe('true');
    expect(panel!.hidden).toBe(false);
  });

  it('criterio 23: Escape cierra el menú y devuelve el foco al botón', async () => {
    b = await boot({ width: 375, reduced: true });
    const btn = toggle();
    btn.click();
    const panel = document.getElementById(btn.getAttribute('aria-controls')!)!;
    const link = panel.querySelector<HTMLAnchorElement>('a')!;
    link.focus();
    press(link, 'Escape');
    expect(btn.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(btn);
  });

  it('criterio 23: elegir un enlace cierra el menú', async () => {
    b = await boot({ width: 375, reduced: true });
    const btn = toggle();
    btn.click();
    const panel = document.getElementById(btn.getAttribute('aria-controls')!)!;
    panel.querySelector<HTMLAnchorElement>('a[href="#visitanos"]')!.click();
    expect(btn.getAttribute('aria-expanded')).toBe('false');
  });

  it('criterio 23: pulsar de nuevo el botón también cierra', async () => {
    b = await boot({ width: 375, reduced: true });
    const btn = toggle();
    btn.click();
    btn.click();
    expect(btn.getAttribute('aria-expanded')).toBe('false');
  });

  it('criterio 24: con el menú abierto main y footer son inert; al cerrar se quita', async () => {
    b = await boot({ width: 375, reduced: true });
    const btn = toggle();
    btn.click();
    expect($('main').hasAttribute('inert')).toBe(true);
    expect($('footer').hasAttribute('inert')).toBe(true);
    btn.click();
    expect($('main').hasAttribute('inert')).toBe(false);
    expect($('footer').hasAttribute('inert')).toBe(false);
  });

  it('criterio 24: al pasar a escritorio con el menú abierto se reinicia', async () => {
    b = await boot({ width: 375, reduced: true });
    const btn = toggle();
    btn.click();
    b.env.setWidth(1280);
    expect(btn.getAttribute('aria-expanded')).toBe('false');
    expect($('main').hasAttribute('inert')).toBe(false);
    expect($('footer').hasAttribute('inert')).toBe(false);
  });

  it('el encabezado ofrece los cinco enlaces de sección', async () => {
    b = await boot({ width: 1280, reduced: true });
    const ids = $$('header nav a[href^="#"]').map((a) => a.getAttribute('href'));
    expect(ids).toEqual(['#inicio', '#historia', '#proceso', '#menu', '#visitanos']);
  });
});
