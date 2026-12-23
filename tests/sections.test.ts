import { describe, it, expect, afterEach, vi } from 'vitest';
import { content } from '../src/data/content';
import { boot, teardown, $, $$, norm, cop, type Booted } from './helpers';

let b: Booted | undefined;
afterEach(() => {
  vi.useRealTimers();
  teardown(b);
  b = undefined;
});

describe('Secciones renderizadas desde los datos', () => {
  it('criterio 9: Inicio tiene un único h1, la frase y el enlace «Ver el menú»', async () => {
    b = await boot({ reduced: true });
    const h1s = $$('h1');
    expect(h1s).toHaveLength(1);
    expect(norm(h1s[0].textContent)).toBe('Coffe JT');
    const inicio = $('#inicio');
    expect(norm(inicio.textContent)).toContain(content.hero.tagline);
    const cta = $$('a', inicio).find((a) => norm(a.textContent) === 'Ver el menú');
    expect(cta?.getAttribute('href')).toBe('#menu');
  });

  it('criterio 11: el menú muestra 3 grupos y 12 tarjetas con nombre, descripción y precio COP', async () => {
    b = await boot({ reduced: true });
    const menu = $('#menu');
    const titles = $$('h3', menu).map((h) => norm(h.textContent));
    expect(titles).toEqual(content.menu.groups.map((g) => g.title));
    const cards = $$('li', menu).filter((li) => li.querySelector('h4'));
    expect(cards).toHaveLength(12);
    const expected = content.menu.groups.flatMap((g) => g.items);
    expected.forEach((item, i) => {
      const text = norm(cards[i].textContent);
      expect(norm(cards[i].querySelector('h4')!.textContent)).toBe(item.name);
      expect(text).toContain(item.description);
      expect(text).toContain(cop(item.price));
    });
  });

  it('criterio 6: cambiar un precio en los datos cambia lo que muestra la página', async () => {
    vi.resetModules();
    vi.doMock('../src/data/content', async () => {
      const real = (await vi.importActual<typeof import('../src/data/content')>('../src/data/content')).content;
      const copy = structuredClone(real);
      copy.menu.groups[0].items[0].price = 123456;
      return { content: copy, default: copy };
    });
    b = await boot({ reduced: true });
    expect(norm($('#menu').textContent)).toContain('$ 123.456');
    vi.doUnmock('../src/data/content');
  });

  it('criterio 12: Visítanos muestra horario, dirección y enlace de WhatsApp', async () => {
    b = await boot({ reduced: true });
    const v = norm($('#visitanos').textContent);
    for (const r of content.visit.schedule) {
      expect(v).toContain(r.days);
      expect(v).toContain(r.hours);
    }
    for (const l of content.visit.address.lines) expect(v).toContain(l);
    expect($$('a[href^="https://wa.me/"]', $('#visitanos'))).toHaveLength(1);
  });

  it('criterio 8: el enlace de WhatsApp es seguro y su nombre accesible menciona WhatsApp', async () => {
    b = await boot({ reduced: true });
    const a = $('#visitanos a[href^="https://wa.me/"]') as HTMLAnchorElement;
    const w = content.visit.whatsapp;
    const expectedHref = `https://wa.me/${w.number}` + (w.message ? `?text=${encodeURIComponent(w.message)}` : '');
    expect(a.getAttribute('href')).toBe(expectedHref);
    expect(a.getAttribute('target')).toBe('_blank');
    const rel = (a.getAttribute('rel') ?? '').split(/\s+/);
    expect(rel).toContain('noopener');
    expect(rel).toContain('noreferrer');
    const name = a.getAttribute('aria-label') ?? a.textContent ?? '';
    expect(name).toMatch(/whatsapp/i);
  });

  it('criterio 13: el pie muestra la marca y el año calculado (no escrito a mano)', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2031-06-15T12:00:00Z'));
    b = await boot({ reduced: true });
    const footer = $('footer');
    expect(norm(footer.textContent)).toContain('Coffe JT');
    expect(norm(footer.textContent)).toContain('2031');
    expect($$('a[href^="#"]', footer).length).toBeGreaterThan(0);
  });
});

describe('Accesibilidad de la estructura (criterio 26)', () => {
  it('lang es, enlace de salto primero, un h1, encabezados sin saltos y landmarks', async () => {
    b = await boot({ reduced: true });
    expect(document.documentElement.getAttribute('lang')).toBe('es');

    const first = $$('a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])')[0];
    expect(norm(first.textContent)).toBe(content.skipLinkLabel);
    const target = document.querySelector(first.getAttribute('href')!);
    expect(target).not.toBeNull();
    expect(target!.tagName === 'MAIN' || !!target!.closest('main')).toBe(true);

    expect($$('h1')).toHaveLength(1);
    const levels = $$('h1,h2,h3,h4,h5,h6').map((h) => Number(h.tagName[1]));
    expect(levels[0]).toBe(1);
    levels.forEach((l, i) => {
      if (i > 0) expect(l, `salto en el encabezado #${i}`).toBeLessThanOrEqual(levels[i - 1] + 1);
    });

    for (const tag of ['header', 'nav', 'main', 'footer']) expect($$(tag).length, tag).toBeGreaterThan(0);
    const sections = $$('main section');
    expect(sections.length).toBeGreaterThanOrEqual(5);
    for (const s of sections) {
      const id = s.getAttribute('aria-labelledby');
      expect(id, `section#${s.id}`).toBeTruthy();
      expect(document.getElementById(id!)?.matches('h1,h2,h3')).toBe(true);
    }
    expect(sections.map((s) => s.id)).toEqual(['inicio', 'historia', 'proceso', 'menu', 'visitanos']);
  });

  it('las ilustraciones SVG decorativas están ocultas y hay al menos 5', async () => {
    b = await boot({ reduced: true });
    const svgs = $$('svg');
    expect(svgs.length).toBeGreaterThanOrEqual(5);
    for (const svg of svgs) {
      const ok = svg.getAttribute('aria-hidden') === 'true' || svg.querySelector('title') || svg.getAttribute('aria-label');
      expect(ok).toBeTruthy();
    }
    expect($$('#proceso li svg')).toHaveLength(4);
    expect($$('#inicio svg').length).toBeGreaterThanOrEqual(1);
  });

  it('listas semánticas: ol para los pasos y ul para los grupos del menú', async () => {
    b = await boot({ reduced: true });
    expect($$('#proceso ol > li')).toHaveLength(4);
    expect($$('#menu ul')).toHaveLength(3);
  });
});
