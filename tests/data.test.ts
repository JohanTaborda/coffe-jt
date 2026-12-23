import { describe, it, expect } from 'vitest';
import { content } from '../src/data/content';
import { readText } from './helpers';

describe('Datos (criterios 4 y 5)', () => {
  it('criterio 4: el menú tiene tres grupos de 4 productos válidos', () => {
    expect(content.menu.groups.map((g) => g.id)).toEqual(['calientes', 'frias', 'reposteria']);
    for (const g of content.menu.groups) {
      expect(g.title.trim()).not.toBe('');
      expect(g.items).toHaveLength(4);
      for (const item of g.items) {
        expect(item.name.trim()).not.toBe('');
        expect(item.description.trim()).not.toBe('');
        expect(Number.isInteger(item.price) && item.price > 0).toBe(true);
      }
    }
  });

  it('criterio 4: cuatro pasos del proceso en orden', () => {
    expect(content.process.steps.map((s) => s.id)).toEqual(['origen', 'tostion', 'preparacion', 'servicio']);
    for (const s of content.process.steps) {
      expect(s.title.trim()).not.toBe('');
      expect(s.text.trim()).not.toBe('');
    }
  });

  it('criterio 4: horario, dirección e historia', () => {
    expect(content.visit.schedule.length).toBeGreaterThanOrEqual(3);
    for (const row of content.visit.schedule) {
      expect(row.days.trim()).not.toBe('');
      expect(row.hours.trim()).not.toBe('');
    }
    expect(content.visit.address.lines.length).toBeGreaterThan(0);
    expect(content.story.paragraphs.length).toBeGreaterThanOrEqual(3);
    expect(content.story.paragraphs.length).toBeLessThanOrEqual(4);
    for (const p of content.story.paragraphs) expect(p.trim()).not.toBe('');
    expect(content.visit.whatsapp.number).toMatch(/^\d+$/);
    expect(content.nav.map((n) => n.id)).toEqual(['inicio', 'historia', 'proceso', 'menu', 'visitanos']);
    expect(content.hero.title).toBe('Coffe JT');
    expect(content.hero.cta).toMatchObject({ label: 'Ver el menú', targetId: 'menu' });
  });

  it('criterio 5: index.html no contiene productos, precios, horario ni dirección', () => {
    const html = readText('index.html');
    const strings: string[] = [];
    for (const g of content.menu.groups) {
      for (const i of g.items) strings.push(i.name, i.description, String(i.price));
    }
    for (const r of content.visit.schedule) strings.push(r.days, r.hours);
    strings.push(...content.visit.address.lines, content.visit.whatsapp.number);
    for (const s of strings) expect(html, s).not.toContain(s);
  });
});
