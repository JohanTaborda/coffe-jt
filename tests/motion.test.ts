import { describe, it, expect, afterEach } from 'vitest';
import { content } from '../src/data/content';
import { boot, teardown, $, $$, allTweens, norm, type Booted } from './helpers';

let b: Booted | undefined;
afterEach(() => {
  teardown(b);
  b = undefined;
});

/** Tweens que afectan a un elemento (incluye los de líneas de tiempo). */
function tweensOf(el: Element) {
  return b!.gsap.getTweensOf(el);
}

function startOf(t: { globalTime(t: number): number }): number {
  return t.globalTime(0);
}

function completeAll(els: Element[]) {
  els.forEach((el) => tweensOf(el).forEach((t) => t.progress(1)));
}

function opacityOf(el: Element): number {
  const v = getComputedStyle(el).opacity;
  return v === '' ? 1 : parseFloat(v);
}

function inlineHiddenOrTransformed(): string[] {
  return $$('[style]')
    .filter((el) => {
      const s = (el as HTMLElement).style;
      return s.opacity === '0' || (s.transform !== '' && s.transform !== 'none') || s.visibility === 'hidden';
    })
    .map((el) => el.tagName + '#' + el.id + '.' + el.className);
}

describe('Animaciones con movimiento permitido', () => {
  it('criterio 14: título, frase y botón de Inicio entran con opacity y y, y terminan visibles', async () => {
    b = await boot({ reduced: false });
    const inicio = $('#inicio');
    const h1 = $('h1');
    const tagline = $$('p', inicio).find((p) => norm(p.textContent) === content.hero.tagline)!;
    const cta = $$('a', inicio).find((a) => norm(a.textContent) === 'Ver el menú')!;
    for (const el of [h1, tagline, cta]) {
      const tweens = tweensOf(el);
      expect(tweens.length, el.tagName).toBeGreaterThan(0);
      const keys = tweens.flatMap((t) => [...Object.keys(t.vars), ...Object.keys((t.vars.startAt as object) ?? {})]);
      expect(keys).toContain('opacity');
      expect(keys).toContain('y');
    }
    completeAll([h1, tagline, cta]);
    for (const el of [h1, tagline, cta]) expect(opacityOf(el)).toBe(1);
  });

  it('criterio 15: un ScrollTrigger por cada parte de la historia, con once', async () => {
    b = await boot({ reduced: false });
    const historia = $('#historia');
    const triggers = b.ScrollTrigger.getAll().filter((st) => st.trigger && historia.contains(st.trigger as Node));
    expect(triggers).toHaveLength(content.story.paragraphs.length);
    for (const st of triggers) expect(st.vars.once).toBe(true);
  });

  it('criterio 16: la sección del proceso queda fijada y revela los pasos en orden', async () => {
    b = await boot({ reduced: false });
    const proceso = $('#proceso');
    const pins = b.ScrollTrigger.getAll().filter(
      (st) => st.pin && (proceso === st.pin || proceso.contains(st.pin as Node) || (st.pin as Node).contains(proceso)),
    );
    expect(pins.length).toBeGreaterThan(0);

    const steps = $$('ol > li', proceso);
    expect(steps).toHaveLength(4);
    expect(steps.map((s) => norm(s.querySelector('h3')?.textContent))).toEqual(
      content.process.steps.map((s) => s.title),
    );

    const firstStart = steps.slice(1).map((li) => {
      const ts = tweensOf(li);
      expect(ts.length, 'cada paso tras el primero se revela con una animación').toBeGreaterThan(0);
      return Math.min(...ts.map(startOf));
    });
    expect(firstStart[0]).toBeLessThan(firstStart[1]);
    expect(firstStart[1]).toBeLessThan(firstStart[2]);
  });

  it('criterio 17: las tarjetas del menú entran escalonadas y terminan visibles', async () => {
    b = await boot({ reduced: false });
    const menu = $('#menu');
    const groups = $$('ul', menu);
    expect(groups).toHaveLength(3);
    const triggers = b.ScrollTrigger.getAll().filter((st) => st.trigger && menu.contains(st.trigger as Node));
    expect(triggers.length).toBeGreaterThanOrEqual(3);

    for (const ul of groups) {
      const cards = $$('li', ul);
      const starts = cards.map((li) => {
        const ts = tweensOf(li);
        expect(ts.length).toBeGreaterThan(0);
        return Math.min(...ts.map(startOf));
      });
      starts.forEach((s, i) => {
        if (i > 0) expect(s).toBeGreaterThan(starts[i - 1]);
      });
      completeAll(cards);
      cards.forEach((c) => expect(opacityOf(c)).toBe(1));
    }
  });

  it('criterio 3 (carga) y 10: «Ver el menú» pide un desplazamiento suave a #menu', async () => {
    b = await boot({ reduced: false });
    const cta = $$('a', $('#inicio')).find((a) => norm(a.textContent) === 'Ver el menú')!;
    cta.click();
    expect(b.scrollCalls.length).toBeGreaterThan(0);
    expect(b.scrollCalls.some((c) => c.behavior === 'smooth')).toBe(true);
    const menu = $('#menu');
    expect(location.hash === '#menu' || menu.contains(document.activeElement)).toBe(true);
  });
});

describe('prefers-reduced-motion', () => {
  it('criterio 18: no hay tweens, ni ScrollTrigger, ni pin, ni estados ocultos', async () => {
    b = await boot({ reduced: true });
    expect(allTweens(b)).toHaveLength(0);
    expect(b.ScrollTrigger.getAll()).toHaveLength(0);
    expect(document.querySelector('.pin-spacer')).toBeNull();
    expect(inlineHiddenOrTransformed()).toEqual([]);
  });

  it('criterio 19: pasos apilados y todo el contenido presente y visible', async () => {
    b = await boot({ reduced: true });
    const proceso = $('#proceso');
    expect((proceso as HTMLElement).style.height).toBe('');
    expect(proceso.getAttribute('style') ?? '').not.toMatch(/100svh/);
    const steps = $$('ol > li', proceso);
    expect(steps).toHaveLength(4);
    for (const li of steps) {
      expect(li.hidden).toBe(false);
      expect(li.getAttribute('style') ?? '').not.toMatch(/display:\s*none|opacity:\s*0\b|position:\s*absolute/);
    }
    expect($$('#historia p')).toHaveLength(content.story.paragraphs.length);
    expect($$('#menu li').filter((li) => li.querySelector('h4'))).toHaveLength(12);
    expect($('#visitanos').hidden).toBe(false);
    expect($('footer').hidden).toBe(false);
  });

  it('criterio 20: «Ver el menú» desplaza de forma instantánea', async () => {
    b = await boot({ reduced: true });
    const cta = $$('a', $('#inicio')).find((a) => norm(a.textContent) === 'Ver el menú')!;
    cta.click();
    expect(b.scrollCalls.length).toBeGreaterThan(0);
    expect(b.scrollCalls.every((c) => c.behavior !== 'smooth')).toBe(true);
    expect(b.scrollCalls.some((c) => c.behavior === 'auto')).toBe(true);
  });

  it('criterio 21: al activar y desactivar reduced motion en vivo no quedan estados ni duplicados', async () => {
    b = await boot({ reduced: false });
    const initial = b.ScrollTrigger.getAll().length;
    expect(initial).toBeGreaterThan(0);

    b.env.setReduced(true);
    expect(b.ScrollTrigger.getAll()).toHaveLength(0);
    expect(allTweens(b)).toHaveLength(0);
    expect(document.querySelector('.pin-spacer')).toBeNull();
    expect(inlineHiddenOrTransformed()).toEqual([]);
    expect($$('#proceso ol > li')).toHaveLength(4);

    b.env.setReduced(false);
    expect(b.ScrollTrigger.getAll()).toHaveLength(initial);

    b.env.setReduced(true);
    b.env.setReduced(false);
    expect(b.ScrollTrigger.getAll()).toHaveLength(initial);
  });
});
