import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, readText, walk } from './helpers';

describe('Proyecto y herramientas', () => {
  it('criterio 2: gsap en dependencies, scripts, lockfile, TS estricto y sin framework de UI', () => {
    const pkg = JSON.parse(readText('package.json'));
    expect(pkg.dependencies?.gsap).toBeTruthy();
    expect(pkg.devDependencies?.gsap).toBeUndefined();
    for (const s of ['dev', 'build', 'preview', 'test']) expect(pkg.scripts?.[s], `script ${s}`).toBeTruthy();
    expect(pkg.scripts.test).toMatch(/vitest\s+(run|--run)/);
    expect(existsSync(join(ROOT, 'package-lock.json'))).toBe(true);
    expect(readText('tsconfig.json')).toMatch(/"strict"\s*:\s*true/);
    const all = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies });
    for (const fw of ['react', 'react-dom', 'vue', 'svelte', 'preact', 'solid-js', '@angular/core', 'lit']) {
      expect(all, fw).not.toContain(fw);
    }
  });

  it('criterio 3: gsap.registerPlugin(ScrollTrigger) aparece una sola vez en src', () => {
    const files = walk('src').filter((f) => /\.(ts|js)$/.test(f));
    const hits = files.flatMap((f) => readText(f).match(/gsap\.registerPlugin\s*\(/g) ?? []);
    expect(hits.length).toBe(1);
    const owner = files.find((f) => /gsap\.registerPlugin\s*\(/.test(readText(f)))!;
    expect(readText(owner)).toMatch(/registerPlugin\s*\(\s*ScrollTrigger\s*\)/);
  });

  it('criterio 34: el workflow de CI corre pruebas y build en pull_request con Node 24', () => {
    const yml = readText('.github/workflows/ci.yml');
    expect(yml).toMatch(/pull_request/);
    expect(yml).toMatch(/node-version:\s*['"]?24/);
    expect(yml).toMatch(/permissions:\s*\n\s+contents:\s*read/);
    expect(yml).not.toMatch(/secrets\./);
    const ci = yml.indexOf('npm ci');
    const test = yml.indexOf('npm test');
    const build = yml.indexOf('npm run build');
    expect(ci).toBeGreaterThanOrEqual(0);
    expect(test).toBeGreaterThan(ci);
    expect(build).toBeGreaterThan(test);
  });

  it('criterio 35: fabrica.json es exactamente el pedido por Johan', () => {
    const raw = JSON.parse(readText('fabrica.json'));
    expect(Object.keys(raw).sort()).toEqual(['imagen', 'instalar', 'pruebas', 'vistaPrevia']);
    expect(raw).toEqual({
      imagen: 'node:24-bookworm',
      instalar: 'npm ci',
      pruebas: 'npm test',
      vistaPrevia: 'npx vite --host 0.0.0.0 --port {puerto} --strictPort',
    });
  });

  it('criterio 37: el README explica instalar, ejecutar, probar, construir y editar precios', () => {
    const md = readText('README.md');
    expect(md).toMatch(/npm ci|npm install/);
    expect(md).toMatch(/npm run dev/);
    expect(md).toMatch(/npm test/);
    expect(md).toMatch(/npm run build/);
    expect(md).toMatch(/src\/data\/content\.ts/);
    expect(md).toMatch(/precio/i);
    expect(md).toMatch(/ejemplo/i);
  });
});
