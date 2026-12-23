/**
 * Ayudas compartidas por las pruebas de aceptación.
 *
 * Contrato que las pruebas esperan de la implementación:
 *  - `src/data/content.ts` exporta `content`.
 *  - `src/lib/format.ts` exporta `formatPrice(price: number): string`.
 *  - `src/lib/whatsapp.ts` exporta `buildWhatsAppUrl(number: string, message?: string): string`.
 *  - `src/main.ts` rellena el HTML de `index.html` desde `content`, inicia la
 *    navegación y las animaciones al importarse (sin esperar a la red).
 *  - GSAP y ScrollTrigger reales (sin simulacro): se inspeccionan los efectos.
 */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { vi } from 'vitest';

export const ROOT = resolve(__dirname, '..');

export function readText(rel: string): string {
  return readFileSync(join(ROOT, rel), 'utf8');
}

/** Lista recursiva de archivos; devuelve [] si la carpeta no existe. */
export function walk(rel: string): string[] {
  const base = join(ROOT, rel);
  if (!existsSync(base)) return [];
  const out: string[] = [];
  for (const name of readdirSync(base)) {
    const full = join(base, name);
    if (statSync(full).isDirectory()) out.push(...walk(join(rel, name)));
    else out.push(join(rel, name));
  }
  return out;
}

export function allCss(): string {
  return walk('src')
    .filter((f) => f.endsWith('.css'))
    .map((f) => readText(f))
    .join('\n');
}

export function norm(s: string | null | undefined): string {
  return (s ?? '').replace(/[\s  ]+/g, ' ').trim();
}

export function cop(price: number): string {
  return norm(
    new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(price),
  );
}

type Listener = () => void;

export interface Env {
  width: number;
  reduced: boolean;
  setReduced(value: boolean): void;
  setWidth(value: number): void;
}

/** matchMedia controlable: permite cambiar la preferencia y el ancho en vivo. */
export function installMatchMedia(width: number, reduced: boolean): Env {
  const lists: { mql: MediaQueryList; query: string; listeners: Set<Listener>; last: boolean }[] = [];

  const evaluate = (query: string): boolean => {
    const parts = query.match(/\([^)]*\)/g) ?? [];
    if (parts.length === 0) return false;
    return parts.every((p) => {
      if (/prefers-reduced-motion:\s*reduce/.test(p)) return env.reduced;
      if (/prefers-reduced-motion:\s*no-preference/.test(p)) return !env.reduced;
      const min = p.match(/min-width:\s*([\d.]+)px/);
      if (min) return env.width >= parseFloat(min[1]);
      const max = p.match(/max-width:\s*([\d.]+)px/);
      if (max) return env.width <= parseFloat(max[1]);
      return false;
    });
  };

  const refresh = () => {
    for (const entry of lists) {
      const now = evaluate(entry.query);
      if (now !== entry.last) {
        entry.last = now;
        entry.listeners.forEach((l) => l());
      }
    }
  };

  const env: Env = {
    width,
    reduced,
    setReduced(value) {
      env.reduced = value;
      refresh();
    },
    setWidth(value) {
      env.width = value;
      Object.defineProperty(window, 'innerWidth', { value, configurable: true, writable: true });
      refresh();
      window.dispatchEvent(new Event('resize'));
    },
  };

  Object.defineProperty(window, 'innerWidth', { value: width, configurable: true, writable: true });

  window.matchMedia = ((query: string) => {
    const listeners = new Set<Listener>();
    const entry = { mql: undefined as unknown as MediaQueryList, query, listeners, last: evaluate(query) };
    const mql = {
      media: query,
      get matches() {
        return evaluate(query);
      },
      onchange: null,
      addListener: (cb: (e: unknown) => void) => listeners.add(() => cb({ matches: evaluate(query), media: query })),
      removeListener: () => undefined,
      addEventListener: (_t: string, cb: (e: unknown) => void) =>
        listeners.add(() => cb({ matches: evaluate(query), media: query })),
      removeEventListener: () => undefined,
      dispatchEvent: () => true,
    } as unknown as MediaQueryList;
    entry.mql = mql;
    lists.push(entry);
    return mql;
  }) as typeof window.matchMedia;

  return env;
}

export interface Booted {
  env: Env;
  gsap: typeof import('gsap').gsap;
  ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;
  scrollCalls: { behavior?: string; target?: unknown }[];
}

export interface BootOptions {
  width?: number;
  reduced?: boolean;
}

/** Carga index.html en el documento de jsdom y arranca `src/main.ts`. */
export async function boot(opts: BootOptions = {}): Promise<Booted> {
  vi.resetModules();
  const env = installMatchMedia(opts.width ?? 1280, opts.reduced ?? false);

  const scrollCalls: Booted['scrollCalls'] = [];
  Element.prototype.scrollIntoView = function (this: Element, arg?: boolean | ScrollIntoViewOptions) {
    scrollCalls.push({ behavior: typeof arg === 'object' ? arg?.behavior : undefined, target: this });
  };
  window.scrollTo = ((arg?: unknown) => {
    scrollCalls.push({ behavior: (arg as ScrollToOptions | undefined)?.behavior });
  }) as typeof window.scrollTo;

  const parsed = new DOMParser().parseFromString(readText('index.html'), 'text/html');
  parsed.querySelectorAll('script').forEach((s) => s.remove());
  document.documentElement.setAttribute('lang', parsed.documentElement.getAttribute('lang') ?? '');
  document.head.innerHTML = parsed.head.innerHTML;
  document.body.innerHTML = parsed.body.innerHTML;

  // Ruta en variable: así los archivos que no arrancan la página no fallan al resolver el import.
  const mainPath = '../src/main';
  await import(/* @vite-ignore */ mainPath);
  await new Promise((r) => setTimeout(r, 0));

  const { gsap } = await import('gsap');
  const { ScrollTrigger } = await import('gsap/ScrollTrigger');
  return { env, gsap, ScrollTrigger, scrollCalls };
}

export function teardown(b?: Booted): void {
  if (b) {
    b.ScrollTrigger.killAll();
    b.gsap.globalTimeline.clear();
  }
  document.body.innerHTML = '';
  document.head.innerHTML = '';
}

export function $(sel: string): HTMLElement {
  const el = document.querySelector<HTMLElement>(sel);
  if (!el) throw new Error(`No existe el elemento ${sel}`);
  return el;
}

export function $$(sel: string, root: ParentNode = document): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(sel));
}

export function allTweens(b: Booted) {
  return b.gsap.globalTimeline.getChildren(true, true, true);
}

/** Colores de un par en CSS: lee las variables de :root. */
export function cssVars(css: string): Record<string, string> {
  const vars: Record<string, string> = {};
  const roots = css.match(/:root\s*\{[^}]*\}/g) ?? [];
  for (const block of roots) {
    for (const m of block.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) vars[m[1]] = m[2].trim();
  }
  return vars;
}

function channel(v: number): number {
  const c = v / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

export function luminance(hex: string): number {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const n = parseInt(h.slice(0, 6), 16);
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
}

export function contrast(a: string, b: string): number {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}
