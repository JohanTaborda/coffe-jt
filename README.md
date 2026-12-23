# Coffe JT

Landing page de una sola página para **Coffe JT**, una cafetería de especialidad. Vite + TypeScript (modo estricto), sin framework de interfaz, con animaciones de GSAP y ScrollTrigger. Respeta `prefers-reduced-motion`.

> **Todos los datos son de ejemplo**: productos, precios, horario, dirección y número de WhatsApp son ficticios hasta que se entreguen los definitivos.

## Requisitos

- Node.js 24

## Cómo usarlo

```bash
npm ci            # instalar dependencias
npm run dev       # servidor de desarrollo
npm test          # pruebas (Vitest, una sola corrida)
npm run build     # chequeo de tipos + build en dist/
npm run preview   # servir el build
```

## Estructura

```
index.html              Estructura semántica y metadatos (sin textos de negocio)
src/data/content.ts     Todos los textos, productos, precios, horario y dirección
src/lib/                Funciones puras (formato COP, enlace de WhatsApp, DOM)
src/render/             Pinta el contenido en el HTML a partir de los datos
src/illustrations/      Ilustraciones SVG propias
src/nav.ts              Menú hamburguesa y desplazamiento a secciones
src/animations/         GSAP y ScrollTrigger (dentro de gsap.matchMedia)
src/styles/             CSS con variables, responsive y texturas
src/main.ts             Arranque
tests/                  Pruebas de aceptación
.github/workflows/      CI: pruebas y build en cada pull request
fabrica.json            Configuración de la vista previa en Proyectos
```

## Cómo editar el contenido

Todo el contenido está en [`src/data/content.ts`](src/data/content.ts). No hay que tocar el HTML.

- **Cambiar un precio:** busca el producto en `menu.groups[].items[]` y cambia `price`. Es un número entero en pesos colombianos (por ejemplo `8500`); la página lo muestra como «$ 8.500».
- **Agregar o quitar productos:** edita la lista `items` del grupo. Las pruebas esperan 4 productos por grupo; si cambias esa cantidad, actualiza también las pruebas.
- **Horario:** `visit.schedule` (una fila por `days` y `hours`).
- **Dirección:** `visit.address.lines` (una línea por elemento).
- **WhatsApp:** `visit.whatsapp.number` (solo dígitos con indicativo, sin `+`, por ejemplo `573001234567`), `displayNumber` (texto visible) y `message` (mensaje inicial opcional).
- **Textos de las secciones:** `hero`, `story`, `process`, `footer` y `ui`.
- **Título y descripción de la página:** `site.title` y `site.description` también están copiados en los metadatos de `index.html` (`<title>` y meta description). Si los cambias en uno, cámbialos también en el otro.

## Vista previa en Proyectos

`fabrica.json` arranca Vite con `--host 0.0.0.0` y `--strictPort`. En `vite.config.ts` se configura `server.allowedHosts: true` porque la vista previa entra al contenedor desde otro host y Vite bloquea hosts desconocidos por defecto. Solo afecta al servidor de desarrollo y de vista previa, no al build.

## Integración continua

`.github/workflows/ci.yml` corre `npm ci`, `npm test` y `npm run build` con Node 24 en cada pull request, con permisos de solo lectura.
