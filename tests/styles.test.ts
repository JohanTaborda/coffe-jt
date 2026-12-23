import { describe, it, expect } from 'vitest';
import { allCss, cssVars, contrast, readText, walk } from './helpers';

describe('Estilos (criterios 25, 27, 28, 29, 30, 31)', () => {
  it('criterio 25: el botón hamburguesa se oculta desde 768 px', () => {
    const css = allCss();
    const block = css.match(/@media\s*\(\s*min-width:\s*768px\s*\)\s*\{([\s\S]*?\n\})/);
    expect(block, 'debe haber @media (min-width: 768px)').not.toBeNull();
    expect(block![1]).toMatch(/display:\s*none/);
  });

  it('criterio 27: foco visible explícito y sin outline: none', () => {
    const css = allCss();
    expect(css).toMatch(/:focus-visible\s*\{[^}]*outline:\s*3px/);
    expect(css).not.toMatch(/outline:\s*(none|0)\b/);
  });

  it('criterio 28: contraste de los pares texto/fondo declarados', () => {
    const v = cssVars(allCss());
    const c = (name: string) => {
      expect(v[name], name).toMatch(/^#[0-9a-f]{3,8}$/i);
      return v[name];
    };
    const normal: [string, string][] = [
      ['--color-crema', '--color-espresso'],
      ['--color-espresso', '--color-crema'],
      ['--color-cafe', '--color-crema'],
      ['--color-espresso', '--color-dorado'],
      ['--color-dorado', '--color-espresso'],
      ['--color-dorado-claro', '--color-espresso-elevado'],
      ['--color-dorado-oscuro', '--color-crema'],
      ['--color-crema', '--color-dorado-oscuro'],
    ];
    for (const [fg, bg] of normal) {
      expect(contrast(c(fg), c(bg)), `${fg} sobre ${bg}`).toBeGreaterThanOrEqual(4.5);
    }
    // El dorado sobre crema no sirve para texto: no debe usarse como color de texto sobre crema.
    expect(contrast(c('--color-dorado'), c('--color-crema'))).toBeLessThan(4.5);
  });

  it('criterio 29: colores en variables, títulos serif, sin fotos ni URLs externas', () => {
    const css = allCss();
    const outsideRoot = css.replace(/:root\s*\{[^}]*\}/g, '');
    expect(outsideRoot).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
    expect(css).toMatch(/h1[\s\S]*?font-family:[^;]*serif|--font-[\w-]+:[^;]*serif/);
    expect(css).not.toMatch(/https?:\/\//);
    expect(css).not.toMatch(/@import\s+url/);
    const files = [...walk('src'), ...walk('public')];
    expect(files.filter((f) => /\.(jpe?g|png|webp|gif|avif)$/i.test(f))).toEqual([]);
    expect(readText('index.html')).not.toMatch(/https?:\/\/(?!www\.w3\.org)/);
  });

  it('criterios 30 y 31: áreas táctiles de 44 px y sección fijada de 100svh', () => {
    const css = allCss();
    expect(css).toMatch(/min-height:\s*(44px|48px|52px|56px)/);
    expect(css).toMatch(/min-width:\s*(44px|48px)/);
    expect(css).toMatch(/100svh/);
    expect(css).toMatch(/scroll-margin-top/);
  });
});
