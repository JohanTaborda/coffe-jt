# Diseño de la corrida #14

Pedido de Johan: «Crear desde cero la landing page de Coffe JT, una cafetería de especialidad. Es una sola página que se recorre con scroll, con transiciones animadas con GSAP y ScrollTrigger.

Secciones, en este orden:
1. Inicio: el nombre Coffe JT, una frase corta y un botón "Ver el menú" que baja a esa sección. Al cargar, el título y la frase entran con una animación suave.
2. Nuestra historia: un texto corto que aparece por partes al hacer scroll.
3. Del grano a la taza: el proceso (origen, tostión, preparación y servicio) como pasos que se revelan uno tras otro en una sección fijada (pin) mientras se hace scroll.
4. Menú: bebidas calientes, bebidas frías y repostería, cada producto con nombre, descripción corta y precio en pesos colombianos. Las tarjetas entran escalonadas.
5. Visítanos: horario, dirección y un enlace a WhatsApp, con datos de ejemplo.
6. Pie de página.

Estilo: cálido y elegante, en tonos café y crema con un acento dorado, y tipografía serif en los títulos. Sin fotos de stock: ilustraciones SVG, degradados y texturas en CSS.

Requisitos:
- Vite y TypeScript, sin framework de interfaz. GSAP con ScrollTrigger como dependencia.
- Responsive: debe verse bien en el celular, con menú hamburguesa.
- Con prefers-reduced-motion activado no hay animaciones y el contenido se muestra directamente.
- Los textos, los productos y los precios del menú, el horario y la dirección van en un archivo de datos, no en el HTML.
- Accesible: HTML semántico, contraste suficiente y navegable con teclado.
- Pruebas con Vitest (npm test) y npm run build sin errores.
- Un workflow de GitHub Actions que corra las pruebas y el build en cada PR.
- Un fabrica.json en la raíz para verla desde Proyectos:
  {"imagen": "node:24-bookworm", "instalar": "npm ci", "pruebas": "npm test", "vistaPrevia": "npx vite --host 0.0.0.0 --port {puerto} --strictPort"}»

Spec de Tiffanni, aprobada por Johan, y diseño de Carolina, con 4 pantallas de Stitch. Lo guardó JT Factory en la rama de la corrida.

## Spec

# Spec: Landing page de Coffe JT (corrida #14)

**Carril:** Nueva función · **Repositorio:** JohanTaborda/coffe-jt · **Rama:** feature/corrida-14-crear-desde-cero-la-landing · **PR contra:** `develop`. Johan lo confirmó.

**Estado del repositorio.** Lo leí. Solo existe `README.md` con una línea (`# coffe-jt`). No hay código, configuración, workflows ni convenciones previas. Todo se crea desde cero.

## Objetivo

Entregar una landing de una sola página para la cafetería de especialidad «Coffe JT». Usa Vite, TypeScript estricto y GSAP con ScrollTrigger, sin framework de interfaz. Tiene seis secciones, es responsive con menú hamburguesa y es accesible. Sin animaciones cuando se pide `prefers-reduced-motion`. Todo el contenido se edita en un único archivo de datos. Incluye pruebas Vitest, CI en GitHub Actions y `fabrica.json`.

## Usuarios

1. Visitante en celular (caso principal): menú, precios, horario y WhatsApp, con navegación usable con el pulgar.
2. Visitante en computador.
3. Persona que usa solo teclado o lector de pantalla.
4. Persona con `prefers-reduced-motion: reduce`.
5. Johan y el equipo: editan un solo archivo de datos y ven la página desde Proyectos.

## Alcance priorizado (MoSCoW)

### Imprescindible (primera versión)
Todo lo siguiente cabe en una primera versión. Es una página estática y pequeña.

- Proyecto Vite + TypeScript estricto, con GSAP y ScrollTrigger como dependencias de producción.
- Las seis secciones en el orden pedido, renderizadas desde el archivo de datos.
- Encabezado con navegación y menú hamburguesa por debajo de 768 px.
- Animaciones de carga, historia, proceso (con pin), tarjetas del menú.
- Variante de reduced motion, con contenido completo y visible.
- Estilos café, crema y dorado, con ilustraciones SVG propias.
- Accesibilidad básica sólida.
- Pruebas (a) a (f) del brief.
- Workflow de CI, `fabrica.json` y README.

### Puede esperar
- Fuentes serif propias incluidas en el proyecto. La primera versión usa una pila serif del sistema, que es válida.
- Pruebas end-to-end en navegador real (Playwright). Se proponen, no se construyen.
- Despliegue, dominio, datos reales del negocio.
- Animación de hover elaborada en las tarjetas.

## Fuera de alcance

Backend, base de datos, formularios, pedidos y pagos. Fotos de stock e imágenes externas. Varios idiomas, modo oscuro, blog, carrito, panel de administración. Analítica, cookies, servicios de terceros, CDN de fuentes. Despliegue. Datos reales.

## Decisiones de la spec (supuestos declarados)

- **S1.** Punto de quiebre de la navegación: **768 px**.
  - Ancho `< 768 px`: hamburguesa.
  - Ancho `>= 768 px`: enlaces visibles.
  - Se implementa con `matchMedia('(min-width: 768px)')` o con CSS equivalente.
- **S2.** Otros puntos de quiebre de diseño: 480 px y 1024 px. Carolina puede ajustarlos con motivo.
- **S3.** El pin del proceso se mantiene en **todos los tamaños**, incluido el celular.
  - Motivo: es la sección con más identidad y funciona bien en móvil si la altura fijada es `100svh`. Solo se ve un paso a la vez y el texto es corto.
  - En móvil la ilustración queda sobre el texto, en columna.
  - Si Camila encuentra un problema real de usabilidad, puede cambiar a pasos apilados con revelado al entrar. Debe justificarlo en el PR y el contenido debe verse completo.
- **S4.** Cantidad fija de productos del menú:
  - 4 bebidas calientes.
  - 4 bebidas frías.
  - 4 piezas de repostería.
  - Total: 12.
- **S5.** Los datos de ejemplo son ficticios. WhatsApp: `573001234567`, mostrado como «+57 300 123 4567». La dirección es inventada y evidentemente de ejemplo. El README lo marca como ejemplo.
- **S6.** Fuentes: pila serif del sistema para títulos, por ejemplo `Georgia, 'Times New Roman', serif`. Cuerpo: pila sans del sistema. Sin CDN.
- **S7.** Entorno de pruebas DOM: `jsdom` o `happy-dom`. La elige el plan de Asley.
- **S8.** La estructura de módulos (por ejemplo `src/data/content.ts`, `src/lib/format.ts`, `src/render/*.ts`, `src/animations/*.ts`, `src/nav.ts`, `src/main.ts`) es una sugerencia. La define el plan técnico. Las pruebas deben poder importar funciones puras sin arrancar la página completa.
- **S9.** Idioma: la interfaz va en español de Colombia. El código va en inglés y los comentarios en español.

## Contenido: campos del archivo de datos (`src/data/content.ts`, tipado)

Exporta un objeto `content` con tipos TypeScript exportados. Todos los textos visibles viven aquí.

| Campo | Tipo | Notas |
|---|---|---|
| `site.name` | string | «Coffe JT» |
| `site.title`, `site.description` | string | Para `<title>` y meta description. Pueden estar también en `index.html` como metadatos. |
| `nav` | `{ id: string; label: string }[]` | Cinco enlaces. `id` coincide con el id de la sección: `inicio`, `historia`, `proceso`, `menu`, `visitanos`. |
| `skipLinkLabel` | string | «Saltar al contenido» |
| `hero.title` | string | «Coffe JT» |
| `hero.tagline` | string | Frase corta |
| `hero.cta` | `{ label: string; targetId: string }` | «Ver el menú», `menu` |
| `story.heading` | string | «Nuestra historia» |
| `story.paragraphs` | `string[]` | 3 a 4 partes, cada una de 1 a 2 frases |
| `process.heading`, `process.intro` | string | «Del grano a la taza» |
| `process.steps` | `{ id: 'origen'｜'tostion'｜'preparacion'｜'servicio'; title: string; text: string }[]` | Exactamente 4, en ese orden |
| `menu.heading` | string | «Menú» |
| `menu.groups` | `{ id: string; title: string; items: { name: string; description: string; price: number }[] }[]` | Tres grupos: `calientes`, `frias`, `reposteria`. `price` es entero positivo en COP. |
| `visit.heading` | string | «Visítanos» |
| `visit.schedule` | `{ days: string; hours: string }[]` | Al menos 3 filas |
| `visit.address` | `{ lines: string[]; note?: string }` | |
| `visit.whatsapp` | `{ number: string; displayNumber: string; label: string; message?: string }` | `number` solo dígitos con indicativo, sin `+` |
| `footer` | `{ text: string; links: { label: string; targetId: string }[] }` | El año se calcula en código, no se guarda |

Las ilustraciones SVG no van en este archivo. Son componentes o plantillas del código, asociadas por `id` de paso.

## Comportamiento de cada sección

### Estructura HTML
`index.html` contiene solo la estructura y los metadatos. Incluye `lang="es"`, `<title>` y meta description. También incluye el enlace «Saltar al contenido», `header`, `nav`, `main` y `footer`, con contenedores vacíos que el TypeScript rellena desde los datos. Ningún texto de producto, precio, horario o dirección aparece en `index.html`.

Los textos de las secciones, es decir los títulos y párrafos que vienen de `content`, se renderizan por código. Las secciones son `section` con `id` (`inicio`, `historia`, `proceso`, `menu`, `visitanos`) y `aria-labelledby` apuntando a su encabezado.

### Encabezado y navegación
- Encabezado fijo en la parte superior con la marca y los enlaces a las secciones.
- Escritorio (`>= 768 px`): enlaces en línea. El botón hamburguesa no se muestra (`display: none`).
- Móvil (`< 768 px`): botón hamburguesa con `aria-expanded` (`false` o `true`) y `aria-controls` con el id del panel de navegación. El panel se despliega bajo el encabezado.
- El menú móvil se cierra:
  - al elegir un enlace;
  - con Escape;
  - al pulsar de nuevo el botón.
- Con Escape el foco vuelve al botón.
- Con el menú abierto en móvil, el contenido de detrás (`main`, `footer`) se marca `inert`. Con ello Tab no sale hacia contenido oculto. El foco queda en el botón y el panel.
- Al cruzar a `>= 768 px` con el menú abierto, el menú se reinicia (cerrado, sin `inert`).
- El botón y los enlaces miden al menos 44 × 44 px de área táctil.
- Los enlaces hacen scroll a la sección. Con movimiento permitido es suave. Con reduced motion es instantáneo.
- Tras navegar, la posición de lectura queda en la sección. Se usa `scroll-margin-top` para compensar el encabezado fijo.

### 1. Inicio
- `h1` «Coffe JT», frase corta y botón «Ver el menú». Es un enlace `<a href="#menu">` con aspecto de botón.
- Ilustración SVG decorativa, por ejemplo una taza con vapor, con `aria-hidden="true"`.
- Fondo con degradado café y textura CSS, sin imágenes.
- **Animación de carga** (movimiento permitido):
  - Disparador: al cargar. No usa ScrollTrigger.
  - Orden: título, frase y botón en secuencia.
  - Duración orientativa: 0,8 s por elemento, con escalonado de 0,15 s.
  - Efecto: `opacity` de 0 a 1 y `y` de 24 px a 0, con `power2.out`.
  - Al terminar todo queda en `opacity: 1` y sin transform residual.
- Clic en «Ver el menú» baja a `#menu`. El `h2` de Menú o la sección queda como posición de lectura. El foco se mueve a la sección con `tabindex="-1"`, o la URL cambia a `#menu`, para que el teclado continúe desde ahí.

### 2. Nuestra historia
- `h2` y entre 3 y 4 partes, cada una un `<p>`.
- Disparador: un ScrollTrigger por parte, con `start: 'top 85%'` y `once: true`.
- Efecto: `opacity` de 0 a 1 y `y` de 32 px a 0, en 0,7 s.
- Las partes anteriores permanecen visibles. No hay reversa.

### 3. Del grano a la taza
- `h2` más cuatro pasos (origen, tostión, preparación, servicio). Cada uno tiene título (`h3`), frase corta y una ilustración SVG propia (`aria-hidden`).
- Cada paso es un elemento de una lista ordenada (`ol`).
- Pin de ScrollTrigger sobre la sección (altura `100svh`):
  - `pin: true`.
  - `scrub` de aproximadamente 0,6 (puede ser `true`).
  - `end: '+=' + (4 × 80% de la altura de la ventana)` o equivalente. Orientativo: unos 300 % de la altura de la ventana.
  - `anticipatePin: 1`.
- Una línea de tiempo revela los pasos en orden 1, 2, 3, 4, cada uno con `opacity` y `y` (más una barra o indicador de progreso con `transform: scaleX`).
- Un paso que ya se reveló puede atenuarse. Solo el paso activo es el principal.
- Al terminar el recorrido, el pin se libera y el scroll continúa hacia Menú. No queda espacio vacío ni salto de diseño.
- Los cuatro pasos existen siempre en el DOM.

### 4. Menú
- `h2` y tres grupos, cada uno con `h3` y una lista (`ul`) de tarjetas (`li`).
- Cada tarjeta muestra `h4` con el nombre, descripción corta y precio.
- El precio se formatea con `Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 })`. Ejemplo: «$ 8.500».
- Se acepta que el espacio entre el símbolo y el número sea el espacio duro que usa Intl. Las pruebas comparan normalizando espacios.
- Animación de entrada:
  - Disparador: un ScrollTrigger por grupo, con `start: 'top 85%'` y `once: true`.
  - Efecto: tarjetas con `opacity` y `y` de 28 px a 0, escalonadas 0,08 s, en 0,6 s cada una.
  - Todas terminan visibles.

### 5. Visítanos
- `h2`, horario como lista de definición (`dl`) o tabla, dirección en `address` y un enlace a WhatsApp.
- El enlace tiene `href="https://wa.me/<number>"` con `<number>` solo dígitos. Si hay `message`, se añade `?text=` codificado con `encodeURIComponent`.
- Lleva `target="_blank"` y `rel="noopener noreferrer"`.
- Su nombre accesible incluye «WhatsApp» y avisa que abre en pestaña nueva. Ejemplo: «Escríbenos por WhatsApp (se abre en una pestaña nueva)».
- Animación opcional y discreta: fundido de entrada, con las mismas reglas de reduced motion.

### 6. Pie de página
- `footer` con la marca, el año calculado con `new Date().getFullYear()`, un texto breve y enlaces a las secciones o al inicio.
- Sin animación obligatoria.

## Reduced motion (comportamiento exacto)

Cuando `matchMedia('(prefers-reduced-motion: reduce)').matches` es verdadero:
- No se crea ninguna animación ni tween de GSAP.
- No se crea ningún ScrollTrigger y no hay pin.
- No se aplica ningún estado inicial oculto: ningún elemento queda con `opacity: 0` ni con transform.
- El scroll a una sección es instantáneo, con `scroll-behavior: auto` y `behavior: 'auto'`.
- Los cuatro pasos se muestran visibles, uno debajo del otro, con su altura natural. No hay sección fija de `100svh`.
- Historia, tarjetas, Visítanos y pie se ven completos de inmediato.

Cambio en vivo:
- La preferencia se evalúa al cargar y se escucha con `gsap.matchMedia()` (o equivalente).
- Al activar reduced motion con la página abierta, se revierte todo (`revert`/`kill`), se limpian los estilos en línea de GSAP y el contenido queda visible sin recargar.
- Al desactivarlo, se vuelven a crear las animaciones sin duplicados.
- Lo mismo aplica al cambio de tamaño: no se acumulan ScrollTrigger duplicados.

Reglas generales:
- Ningún contenido se oculta con CSS esperando a JavaScript.
- Los estados iniciales (`opacity: 0`) los pone el código de animación justo antes de animar, y solo si la animación va a ejecutarse.
- Se animan solo `transform` y `opacity`. La única excepción es el indicador de progreso, que usa `scaleX`.
- GSAP y ScrollTrigger se registran una sola vez con `gsap.registerPlugin(ScrollTrigger)`.

## Estilo visual (guía mínima; Carolina precisa en nf-diseno)

Todos los colores son variables CSS en `:root`. Propuesta inicial:

| Variable | Valor orientativo | Uso |
|---|---|---|
| `--color-espresso` | `#2B1A12` | Fondos oscuros, texto principal |
| `--color-cafe` | `#5A3A28` | Texto secundario sobre crema |
| `--color-crema` | `#F6EEDF` | Fondos claros |
| `--color-dorado` | `#B8863B` | Acento sobre fondos oscuros |
| `--color-dorado-oscuro` | `#7A5516` o similar | Acento sobre crema |

Reglas de contraste:
- Dorado `#B8863B` sobre espresso da unos 5,2:1 (lo calculé). Sirve.
- Dorado `#B8863B` sobre crema da unos 2,8:1. No sirve para texto. Sobre crema se usa un dorado más oscuro o el dorado solo en elementos decorativos.
- Carolina valida los valores finales.
- Los pares texto/fondo usados se declaran en un lugar fácil de probar (por ejemplo un módulo de tokens de color, o un comentario con la lista de pares).

Otras reglas:
- Títulos en serif.
- Degradados y texturas con CSS, como `repeating-linear-gradient` y `radial-gradient`.
- Ilustraciones SVG propias, en línea o como archivos del proyecto: una para Inicio y una por cada paso, cinco como mínimo.
- Sin imágenes de foto ni fuentes desde CDN.
- `:focus-visible` con un contorno de al menos 3:1 sobre cualquier fondo adyacente.

## Criterios de aceptación

Cada criterio se puede automatizar con Vitest (jsdom o happy-dom). Cuando el entorno no puede medir algo, por ejemplo el layout real, el pin o el contraste renderizado, el criterio indica la forma de verificarlo.

Los criterios 1 a 28 son la traducción verificable del brief. Cada requisito del brief tiene al menos un criterio. Las referencias entre paréntesis son a los requisitos del brief.

**Proyecto y herramientas**

1. (Req. 1, 2) Dado un clon limpio, cuando se ejecuta `npm ci` y luego `npm run build`, entonces ambos terminan con código 0, sin errores de TypeScript, y se genera `dist/`. Verificación: comando.
2. (Req. 1, 2) Dado `package.json`, cuando se lee, entonces `gsap` está en `dependencies` (no en `devDependencies`). Hay scripts `dev`, `build`, `preview` y `test`, y `package-lock.json` está versionado. `tsconfig.json` tiene `strict: true`. No aparece ningún framework de interfaz (react, vue, svelte, etc.). Verificación: prueba que lee el JSON.
3. (Req. 2) Dado el código fuente, cuando se busca `registerPlugin`, entonces `gsap.registerPlugin(ScrollTrigger)` aparece una sola vez. Verificación: prueba o búsqueda de texto.

**Datos**

4. (Req. 10, 15a) Dado `content`, cuando se valida su forma, entonces:
   - existen tres grupos de menú con ids `calientes`, `frias` y `reposteria`, con 4 productos cada uno;
   - cada producto tiene `name` y `description` no vacíos y `price` entero positivo (`Number.isInteger(price) && price > 0`);
   - `process.steps` tiene exactamente 4 pasos en el orden origen, tostion, preparacion, servicio, cada uno con título y texto no vacíos;
   - `visit.schedule` tiene al menos 3 filas no vacías;
   - `visit.address.lines` no está vacío;
   - `story.paragraphs` tiene de 3 a 4 elementos no vacíos.
5. (Req. 10) Dado `index.html`, cuando se lee su contenido, entonces no contiene ningún nombre ni precio de producto, ni el horario ni la dirección que estén en `content`. Verificación: prueba que lee el archivo y busca cada cadena.
6. (Req. 10) Dado un `content` modificado (un precio cambiado), cuando se renderiza, entonces el DOM muestra el nuevo precio sin tocar otros archivos. Verificación: prueba que renderiza con datos de prueba.

**Formato y enlaces**

7. (Req. 6, 15b) Dado el formateador de precios, cuando recibe `8500`, entonces devuelve «$ 8.500» (normalizando espacios duros). Con `12000` devuelve «$ 12.000». Nunca muestra decimales.
8. (Req. 7, 15f) Dado el generador del enlace de WhatsApp, cuando recibe un número de solo dígitos, entonces el `href` es `https://wa.me/<número>`. Si hay mensaje, añade `?text=` codificado. Dado el enlace renderizado, entonces tiene `target="_blank"`, `rel` con `noopener` y `noreferrer`, y su nombre accesible incluye «WhatsApp».

**Secciones**

9. (Req. 3) Dado el DOM renderizado, cuando se revisa Inicio, entonces existe un único `h1` con el texto «Coffe JT», una frase y un enlace «Ver el menú» con `href="#menu"`.
10. (Req. 3) Dado que el visitante activa «Ver el menú» con clic o Enter, cuando se procesa el evento, entonces se pide desplazar a `#menu`. Con movimiento permitido es suave, con reduced motion es instantáneo, y el foco o la posición de lectura quedan en la sección Menú. Verificación: prueba con la función de scroll simulada; la posición real se comprueba manualmente.
11. (Req. 6, 15c) Dado `content`, cuando se renderiza el menú, entonces hay tres grupos (`h3`) con los títulos de los datos, y 12 tarjetas en total. Cada tarjeta tiene nombre, descripción y precio formateado en COP. Los productos aparecen en el orden de los datos.
12. (Req. 7) Dado `content`, cuando se renderiza Visítanos, entonces el horario muestra todas las filas, la dirección todas sus líneas y hay un enlace de WhatsApp.
13. (Req. 8) Dado el pie de página renderizado, cuando se revisa, entonces muestra la marca y el año igual a `new Date().getFullYear()`. Se prueba con un reloj simulado de otro año, para comprobar que no está escrito a mano. Hay enlaces de regreso a las secciones.

**Animaciones (movimiento permitido)**

No se miden en pixeles reales. Se simula GSAP o se inspeccionan las llamadas.

14. (Req. 3) Dado movimiento permitido, cuando se inicia la animación de carga, entonces se crea una animación sobre el título, la frase y el botón de Inicio, con `opacity` y `y`. Al completarse, esos elementos quedan con `opacity` 1.
15. (Req. 4) Dado movimiento permitido, cuando se inician las animaciones, entonces se crea un ScrollTrigger por cada parte de la historia (`story.paragraphs.length`), con `once: true`.
16. (Req. 5) Dado movimiento permitido, cuando se inician las animaciones, entonces se crea un ScrollTrigger sobre la sección Del grano a la taza con `pin` activo. Una línea de tiempo revela los cuatro pasos en el orden origen, tostión, preparación, servicio. Verificación: prueba con ScrollTrigger simulado. El comportamiento real (fijado, liberación y continuación hacia Menú) se verifica manualmente o con prueba en navegador real, y queda anotado en el PR.
17. (Req. 6) Dado movimiento permitido, cuando se inician las animaciones del menú, entonces se crea una animación escalonada (`stagger` mayor que 0) sobre las tarjetas. Todas terminan con `opacity` 1.

**Reduced motion**

18. (Req. 12, 15e) Dado `prefers-reduced-motion: reduce` activo, cuando se inicializa la página, entonces no se llama a ningún tween, timeline ni `ScrollTrigger.create` de GSAP, no hay pin, y ningún elemento tiene `opacity: 0` ni transform en línea.
19. (Req. 12) Dado reduced motion activo, cuando se revisa el DOM, entonces los cuatro pasos del proceso están presentes y visibles, uno debajo del otro, sin altura fija de `100svh`. También son visibles el título, las partes de la historia, las 12 tarjetas, Visítanos y el pie.
20. (Req. 12) Dado reduced motion activo, cuando se activa «Ver el menú», entonces el desplazamiento usa `behavior: 'auto'` (instantáneo).
21. (Req. 12) Dado movimiento permitido y la página abierta, cuando el `MediaQueryList` de reduced motion cambia a verdadero, entonces se revierten las animaciones (`revert` o `kill`), el contenido queda visible y no hay estilos de estado inicial residuales, sin recargar. Y cuando vuelve a falso, se recrean sin duplicados (el número de ScrollTrigger activos es el mismo que tras la carga inicial). Verificación: prueba con `matchMedia` simulado.

**Navegación**

22. (Req. 9, 15d) Dado un ancho móvil (por debajo de 768 px), cuando el visitante activa el botón hamburguesa, entonces el panel de navegación se muestra y `aria-expanded` es `true`. El botón tiene `aria-controls` con el id del panel, y el panel existe.
23. (Req. 9, 15d) Dado el menú abierto, cuando se pulsa Escape, entonces el menú se cierra, `aria-expanded` es `false` y el foco regresa al botón. Cuando se elige un enlace, entonces el menú se cierra y `aria-expanded` es `false`.
24. (Req. 9) Dado el menú abierto en móvil, cuando se revisa el DOM, entonces `main` y `footer` tienen `inert`. Al cerrar, `inert` se quita. Al pasar a `>= 768 px`, el menú se reinicia (cerrado, sin `inert`).
25. (Req. 9) Dado un ancho de escritorio (1280 px), cuando se ve el encabezado, entonces los enlaces están visibles y el botón hamburguesa no se muestra. Verificación: la CSS declara `display: none` para el botón en `min-width: 768px` (prueba que lee el CSS); la comprobación visual queda manual.

**Accesibilidad**

26. (Req. 14) Dado el HTML renderizado, cuando se revisa su estructura, entonces:
    - `<html lang="es">`;
    - el primer enlace enfocable es «Saltar al contenido» y apunta al contenido principal;
    - hay exactamente un `h1`;
    - los encabezados no saltan de nivel;
    - existen `header`, `nav`, `main`, `footer` y cada `section` tiene un encabezado referenciado con `aria-labelledby`;
    - las ilustraciones SVG decorativas tienen `aria-hidden="true"`;
    - los elementos interactivos son enlaces o botones nativos.
27. (Req. 14) Dado el CSS, cuando se revisa, entonces existe un estilo `:focus-visible` explícito, ningún `outline: none` sin reemplazo, y el recorrido con Tab sigue el orden del DOM, que coincide con el orden visual. Verificación: prueba de texto sobre el CSS más revisión manual con teclado.
28. (Req. 14, 13) Dado el conjunto de colores definido como variables CSS, cuando se calcula el contraste de cada par texto/fondo declarado, entonces el texto normal alcanza 4,5:1 y el texto grande y los componentes de interfaz 3:1. Verificación: prueba que calcula la razón desde los valores del CSS. Es obligatorio incluir el dorado sobre café y el dorado sobre crema.

**Estilo y responsive**

29. (Req. 13) Dado el código y los estilos, cuando se inspeccionan, entonces los colores salen de variables CSS (sin colores hexadecimales sueltos fuera de `:root`). Los títulos declaran una fuente serif, y no hay archivos de imagen de foto (`.jpg`, `.jpeg`, `.png`, `.webp`) ni URLs externas en estilos o HTML. Las ilustraciones son SVG.
30. (Req. 11) Dado un ancho de 320 px, cuando se recorre la página, entonces no hay desplazamiento horizontal, ningún texto se corta, y los botones y enlaces principales miden al menos 44 × 44 px. Verificación: las reglas CSS de `min-height` y `min-width` de 44 px se comprueban por prueba. Lo demás se verifica manualmente a 320 px y se anota en el PR, porque jsdom no calcula layout.
31. (Req. 11) Dado el pin en móvil, cuando se revisa la decisión S3, entonces la sección queda con `100svh`. Si Camila cambia a pasos apilados, lo justifica en el PR.

**CI, vista previa y README**

32. (Req. 15) Dado un clon limpio, cuando se ejecuta `npm test`, entonces termina con código 0 sin quedarse en modo observador (se usa `vitest run`). Las pruebas cubren los puntos (a) a (f) del brief y no usan la red.
33. (Req. 16) Dado un clon limpio, cuando se ejecuta `npm run build`, entonces termina con código 0.
34. (Req. 17) Dado `.github/workflows/ci.yml`, cuando se lee, entonces:
    - se dispara en `pull_request`;
    - usa Node 24;
    - ejecuta `npm ci`, `npm test` y `npm run build`, en ese orden;
    - declara `permissions: contents: read`;
    - no usa secretos.
35. (Req. 18) Dado `fabrica.json` en la raíz, cuando se lee, entonces es JSON válido con exactamente las cuatro claves y estos valores: `{"imagen": "node:24-bookworm", "instalar": "npm ci", "pruebas": "npm test", "vistaPrevia": "npx vite --host 0.0.0.0 --port {puerto} --strictPort"}`. El marcador `{puerto}` queda tal cual. Verificación: prueba que lee y compara.
36. (Req. 18) Dado el comando de `vistaPrevia` con un puerto libre, cuando se abre desde fuera del contenedor, entonces la página carga. Si el puerto está ocupado, Vite falla (por `strictPort`). Si Vite bloquea el host de acceso, se configura `server.allowedHosts` en `vite.config.ts` y se anota el motivo en un comentario. Verificación: manual desde Proyectos.
37. (Req. 19) Dado el `README.md`, cuando un colega nuevo lo lee, entonces puede instalar, ejecutar, probar, construir y cambiar un precio del menú siguiendo solo ese documento. Incluye la estructura del proyecto y declara que los datos son de ejemplo.

### Cobertura por requisito del brief

| Requisito | Criterios |
|---|---|
| 1, 2 | 1, 2, 3 |
| 3 | 9, 10, 14 |
| 4 | 15 |
| 5 | 16, 19 |
| 6 | 7, 11, 17 |
| 7 | 8, 12 |
| 8 | 13 |
| 9 | 22, 23, 24, 25 |
| 10 | 4, 5, 6 |
| 11 | 30, 31 |
| 12 | 18, 19, 20, 21 |
| 13 | 28, 29 |
| 14 | 26, 27, 28 |
| 15 | 32 (y 4, 7, 11, 22 a 23, 18, 8) |
| 16 | 1, 33 |
| 17 | 34 |
| 18 | 35, 36 |
| 19 | 37 |

## Qué significa terminado

- Los criterios 1 a 37 se cumplen, o los que no se pueden automatizar quedan comprobados a mano y anotados en la descripción del PR.
- `npm ci`, `npm test` y `npm run build` terminan con código 0 en un clon limpio.
- El workflow corre en verde en el PR.
- `fabrica.json` es idéntico al pedido.
- El README está actualizado.
- No quedan archivos temporales ni datos reales.
- El PR se abre contra `develop`.

## Archivos que probablemente cambian (todos nuevos)

- `package.json` y `package-lock.json`: dependencias y scripts.
- `tsconfig.json`: TypeScript estricto.
- `vite.config.ts`: configuración de Vite, `server.allowedHosts` si hace falta, y configuración de Vitest (entorno DOM, `vitest run`).
- `index.html`: estructura semántica y metadatos.
- `src/data/content.ts`: datos tipados.
- `src/lib/*.ts`: formato COP, enlace de WhatsApp (funciones puras).
- `src/render/*.ts`: render del contenido desde los datos.
- `src/nav.ts`: menú hamburguesa, `inert`, Escape y foco.
- `src/animations/*.ts`: animaciones con `gsap.matchMedia`.
- `src/illustrations/*.ts`: ilustraciones SVG.
- `src/styles/*.css`: variables, layout, responsive, texturas.
- `src/main.ts`: arranque.
- `tests/**/*.test.ts`: pruebas de los criterios.
- `.github/workflows/ci.yml`: CI.
- `fabrica.json`: vista previa en Proyectos.
- `README.md`: documentación.
- `.gitignore`: `node_modules`, `dist`.

## Quién implementa

**Camila** tiene la parte principal: página, animaciones, menú hamburguesa, estilos e ilustraciones.

Johnatan puede encargarse, si el plan de Asley se lo asigna, del archivo de datos tipado, las funciones puras (formato COP, enlace de WhatsApp) y la configuración de herramientas (Vitest, CI). No hay backend. Si no tiene trabajo propio, lo declara en su entrega.

## Riesgos

1. **Contenido oculto si falla el script o reduced motion.** Se evita así: los estados iniciales los pone solo el código de animación justo antes de animar, nunca el CSS. Los criterios 18, 19 y 21 lo verifican.
2. **Animaciones duplicadas al cambiar preferencia o tamaño.** Se evita creando todo dentro de `gsap.matchMedia()` y revirtiéndolo al cambiar. El criterio 21 lo verifica.
3. **Pin incómodo en móvil** (barra de direcciones que cambia el alto, saltos). Se evita con `100svh`, `anticipatePin` y un `end` proporcional. S3 deja una salida justificada.
4. **Contraste insuficiente del dorado sobre crema.** Se evita usando un dorado oscuro sobre crema y validando los pares con una prueba (criterio 28).
5. **Foco que escapa con el menú abierto.** Se evita con `inert` en `main` y `footer` y con retorno del foco al botón (criterios 23 y 24).
6. **Vista previa bloqueada por el host de Vite desde Proyectos.** Se evita con `server.allowedHosts` y una anotación del motivo (criterio 36).
7. **Pruebas que dependen de layout o de ScrollTrigger real, que jsdom no calcula.** Se evita probando las llamadas y los estados (con GSAP simulado) y dejando la comprobación visual de 320 px y del pin a una revisión manual anotada en el PR.
8. **Crecimiento del alcance** (fuentes propias, hover elaborado, pruebas e2e). Quedan en «puede esperar» y se proponen aparte.

## Pregunta resuelta

El PR va contra `develop`, según Johan.

## Diseño

# Diseño: Landing de Coffe JT (corrida #14)

**Estado del repositorio.** Lo revisé. Solo tiene `README.md` y no hay estilos ni componentes que heredar. Por eso la paleta y la tipografía de abajo son propuestas mías, dentro de lo que dice la spec (café, crema y dorado, con serif en los títulos). Camila las implementa tal cual.

**Alcance.** Este diseño no cambia el alcance de la spec. La spec pide 5 secciones más el pie. Los puntos que la spec deja a la implementación o a mí están marcados como **Decisión**.

## 1. Tokens de diseño

### Colores (variables CSS en `:root`)
No hay hexadecimales sueltos fuera de `:root`. Las razones de contraste las calculé con la fórmula WCAG 2.2.

| Variable | Valor | Uso |
|---|---|---|
| `--color-espresso` | `#2B1A12` | Fondo oscuro (Inicio, Proceso, Menú, pie) y texto sobre crema |
| `--color-espresso-elevado` | `#362218` | Tarjetas del menú sobre espresso |
| `--color-cafe` | `#5A3A28` | Texto secundario sobre crema |
| `--color-crema` | `#F6EEDF` | Fondo claro y texto sobre oscuro |
| `--color-dorado` | `#B8863B` | Acento sobre oscuro, relleno de botón primario, decoración |
| `--color-dorado-claro` | `#E3B766` | Precios y detalles de texto sobre espresso |
| `--color-dorado-oscuro` | `#7A5516` | Acento de texto, botón y enlaces sobre crema |
| `--color-borde` | `rgba(184,134,59,.30)` | Líneas finas y bordes de tarjeta |

**Pares texto/fondo declarados** (para la prueba del criterio 28):

| Texto | Fondo | Razón | Mínimo | Resultado |
|---|---|---|---|---|
| crema | espresso | ≈ 14,7:1 | 4,5 | Cumple |
| espresso | crema | ≈ 14,7:1 | 4,5 | Cumple |
| cafe | crema | ≈ 8,9:1 | 4,5 | Cumple |
| espresso | dorado (botón primario) | ≈ 5,2:1 | 4,5 | Cumple |
| dorado | espresso | ≈ 5,2:1 | 4,5 | Cumple |
| dorado-claro | espresso-elevado | > 8:1 | 4,5 | Cumple |
| dorado-oscuro | crema | ≈ 5,8:1 | 4,5 | Cumple |
| crema | dorado-oscuro (botón WhatsApp) | ≈ 5,8:1 | 4,5 | Cumple |
| dorado | crema | ≈ 2,8:1 | 3 | **No cumple. Prohibido para texto o bordes de control sobre crema.** Solo decoración sin información. |

Otras reglas de contraste:
- Los pasos atenuados del proceso no bajan de `opacity: .65`. Con ese valor, el crema sobre espresso queda en ≈ 6,8:1.
- El borde de foco usa `--color-dorado-claro` (`#E3B766`) sobre fondos oscuros y `--color-espresso` sobre crema. En los dos casos supera 3:1.

### Tipografía (sin CDN)
- Títulos: `Georgia, 'Times New Roman', serif`.
- Cuerpo: `system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`.
- Escala fluida con `clamp()`:

| Elemento | Tamaño | Notas |
|---|---|---|
| h1 | `clamp(2.75rem, 8vw, 5.5rem)` | |
| h2 | `clamp(2rem, 5vw, 3.25rem)` | |
| h3 | `clamp(1.375rem, 3vw, 1.75rem)` | |
| h4 (producto) | 1.25 rem | |
| Cuerpo | 1 rem (16 px) | Interlineado 1,6 |
| Texto de lectura (historia, frases) | 1.125 rem (18 px) | |
| Etiquetas | 0.875 rem | Con `letter-spacing: .04em` |

- Ninguna palabra queda por debajo de 14 px.
- Los precios usan números tabulares: `font-variant-numeric: tabular-nums`.
- **Nota:** las pantallas de Stitch usan Libre Caslon Text y DM Sans. Son solo una referencia visual. Producción usa la pila del sistema (S6), por eso las formas de las letras pueden variar un poco.

### Espaciado, forma y textura
- Escala de espaciado: 4, 8, 16, 24, 40, 64, 96 px.
- Padding vertical de sección: `clamp(4rem, 10vw, 7rem)`.
- Ancho máximo de contenido: 1120 px. Ancho máximo de lectura: 62 ch.
- Radio: 8 px en tarjetas, 6 px en botones.
- Textura de grano en CSS, sin imágenes: `repeating-linear-gradient(45deg, rgba(246,238,223,.025) 0 2px, transparent 2px 6px)` sobre `radial-gradient(ellipse at 70% 20%, #4a2e20, #2B1A12 60%)`.
- Sombras suaves, y las capas se distinguen por tono (espresso → espresso elevado).

### Puntos de quiebre
- **768 px:** hamburguesa o enlaces, según la spec S1.
- **480 px:** el menú pasa de 1 a 2 columnas. Los pasos del proceso se apilan en vertical por debajo de 768 px.
- **1024 px:** el menú pasa a 4 columnas, y el proceso y el hero usan dos columnas.
- Aprobados 480 y 1024 de S2, sin cambios.
- La página funciona desde 320 px, sin scroll horizontal.

### Botones y enlaces
- **Primario:** fondo dorado, texto espresso, peso 600, `min-height: 44px`, padding 0 28 px.
  - Hover: `#C9974A`.
  - Activo: se oscurece un poco.
- **WhatsApp (sobre crema):** fondo dorado-oscuro y texto crema.
- **Enlaces de navegación:** `min-height: 44px` y `min-width: 44px`, con `display: inline-flex` y `align-items: center`.
- **Foco:** `:focus-visible { outline: 3px solid <color de foco>; outline-offset: 3px; }` en todos los interactivos.
- Nunca hay `outline: none` sin reemplazo.

## 2. Flujo y navegación

La página se recorre en este orden: **Inicio → Nuestra historia → Del grano a la taza → Menú → Visítanos → Pie.**

- El visitante llega a Inicio y ve el título y la frase.
- Pulsa «Ver el menú» o un enlace del encabezado.
- La página se desplaza hasta la sección. Es suave con movimiento permitido e instantáneo con reduced motion.
- La sección destino lleva `tabindex="-1"`, `scroll-margin-top` igual a la altura del encabezado (72 px móvil, 80 px escritorio) y recibe el foco, para que Tab continúe desde ahí.
- El orden de foco por Tab es: «Saltar al contenido» → marca → enlaces (o botón hamburguesa) → contenido de `main` → enlaces del pie.
- El orden coincide con el orden visual.

### Encabezado
- Altura de 72 px en móvil y 80 px en escritorio. Es fijo (`position: fixed`).
- Fondo espresso al 92 % de opacidad, con borde inferior `--color-borde`.
- Marca «Coffe JT» a la izquierda, en serif y como enlace a `#inicio`.
- **≥ 768 px:** cinco enlaces en línea con `gap` de 8 px. El botón hamburguesa tiene `display: none`.
- **< 768 px:**
  - Botón hamburguesa de 48 × 48 px a la derecha. Tiene tres barras en CSS y `aria-label="Abrir menú de navegación"` (cambia a «Cerrar menú de navegación»).
  - Lleva también `aria-expanded` y `aria-controls="nav-panel"`.
  - El panel se despliega bajo el encabezado, a ancho completo.
  - Fondo espresso elevado y enlaces en columna de 56 px de alto, con separadores finos.
  - Al abrir, `main` y `footer` quedan `inert` y el botón cambia a un icono de cierre (X).
- Cerrar: elegir un enlace, Escape o pulsar el botón de nuevo. Con Escape, el foco vuelve al botón.
- Cruzar a ≥ 768 px con el menú abierto lo reinicia.
- **Estado del enlace actual:** subrayado dorado de 2 px y `aria-current="true"` en la sección visible (opcional, solo con scroll-spy simple). No es obligatorio.
- «Saltar al contenido» es el primer enlace del DOM. Está fuera de pantalla hasta recibir foco y entonces aparece arriba a la izquierda, sobre el encabezado, con fondo dorado y texto espresso.

## 3. Pantallas / secciones

Cada sección es un `<section id="…" aria-labelledby="…">`, con su encabezado referenciado.

### 3.1 Inicio (`#inicio`)
**Objetivo:** presentar la marca y llevar al menú.

**Fondo:** degradado radial café con textura de líneas en CSS, de crema sobre espresso. Altura mínima `100svh`.

**Contenido, en orden:**
1. `h1` «Coffe JT» (crema, serif grande).
2. Frase (`hero.tagline`). Propuesta de texto: «Café de especialidad, tostado con calma y servido con cariño.»
3. Enlace con aspecto de botón primario, «Ver el menú», `href="#menu"`.
4. Ilustración SVG de una taza con vapor, `aria-hidden="true"`.
   - Trazo crema y dorado, sobre un plato circular.
   - Tres líneas de vapor curvas.
   - Granos de café decorativos de fondo.

**Layout:**
- **≥ 1024 px:** dos columnas. Texto a la izquierda y taza a la derecha, ocupando ≈ 45 % del ancho.
- **< 1024 px:** una columna centrada. Texto arriba y taza debajo, con altura máxima de 40svh.
- Todo el contenido queda dentro de la zona que no tapa el encabezado.

**Movimiento (movimiento permitido):**
- Carga: h1, frase y botón entran en secuencia.
- `opacity` de 0 a 1 y `y` de 24 px a 0, con 0,8 s, escalonado de 0,15 s y `power2.out`.
- El vapor de la taza puede tener una oscilación sutil en CSS (`@keyframes` de transform y opacity, ciclo de 6 s).
- Esa oscilación se desactiva con `@media (prefers-reduced-motion: reduce)`.

**Estados:**
- **Cargando:** no hay carga de red. El contenido se renderiza de forma síncrona desde `content`. Antes de que el script pinte, un `<noscript>` mínimo en `index.html` dice «Esta página necesita JavaScript para mostrar el contenido». Es texto de interfaz, no de negocio.
- **Vacío:** no aplica; los datos son estáticos y la prueba 4 los valida.
- **Error:** si el render falla, `main` queda con un mensaje de respaldo, descrito en la sección 5.

**Accesibilidad:**
- Un solo `h1`.
- El botón tiene contraste de 5,2:1 con su texto.
- Foco visible.

### 3.2 Nuestra historia (`#historia`)
**Objetivo:** contar el origen de la marca de forma breve y cálida.

**Fondo:** crema (`--color-crema`), con un sutil grano en CSS. Texto espresso y café.

**Contenido:**
- `h2` «Nuestra historia», con un ornamento: una línea dorada corta de 48 px bajo el título. Es decorativa con `aria-hidden` y no se usa dorado como texto.
- 3 a 4 `<p>` en una columna centrada de 62 ch. Cada uno de 1 a 2 frases, con texto de lectura de 18 px.
- El primer párrafo lleva una letra capital decorativa solo con CSS (`::first-letter`, serif, color dorado-oscuro).

**Ejemplo de datos (los define `content`):**
1. «Coffe JT nació en una cocina pequeña, con un tostador usado y mucha curiosidad.»
2. «Trabajamos de la mano con familias caficultoras del Huila y Nariño, y pagamos precios justos por cada cosecha.»
3. «Hoy tostamos en lotes pequeños para que cada taza sepa a su origen.»

**Movimiento:** cada parte aparece al llegar a `top 85%` (`opacity` y `y` de 32 px a 0, 0,7 s, `once: true`). Las anteriores siguen visibles.

**Estados:** vacío o error no aplican de forma propia. Si `story.paragraphs` llegara vacío, la prueba de forma de datos falla en CI.

### 3.3 Del grano a la taza (`#proceso`)
**Objetivo:** explicar el proceso en cuatro pasos, uno a la vez.

**Fondo:** espresso con grano de CSS.

**Estructura fija (con pin, altura `100svh`):**
- `h2` «Del grano a la taza» y una frase de introducción (`process.intro`), arriba y centrados.
- **Indicador de progreso:**
  - Una barra horizontal de 4 px con fondo `--color-borde` y relleno dorado.
  - El relleno usa `transform: scaleX` y `transform-origin: left`.
  - Cuatro marcas numeradas (1 a 4) sobre la barra.
  - La marca del paso activo se rellena de dorado con número espresso. Las demás tienen contorno de crema.
  - Es decorativa: `aria-hidden`. El orden de los pasos ya lo da la `ol`.
- **Lista ordenada `ol`** con 4 `li`, uno por paso. Todos están en el DOM siempre. En pantalla se superponen en la misma celda de la cuadrícula (`grid-area: 1/1`), y el activo está arriba.

**Contenido de cada paso:**
- Número grande decorativo (serif, dorado, `aria-hidden`).
- `h3` con el título («Origen», «Tostión», «Preparación», «Servicio»).
- Una frase corta de 1 a 2 líneas.
- Ilustración SVG propia (`aria-hidden="true"`):
  1. **Origen:** rama de cafeto con hojas y cerezas, y una montaña al fondo.
  2. **Tostión:** tambor tostador con granos y llama.
  3. **Preparación:** filtro V60 con gota cayendo y vaso medidor.
  4. **Servicio:** taza servida sobre plato, con vapor.
- Trazo crema y relleno dorado, mismo grosor de línea (2 px) en las cuatro.

**Layout:**
- **≥ 768 px:** dos columnas. Ilustración a la izquierda (≈ 45 %) y texto a la derecha.
- **< 768 px:** una columna. Ilustración arriba (máximo 34svh) y texto debajo (**decisión S3: pin se mantiene también en móvil**).
- En 320 px el título del paso va a 1.375 rem y la frase a 1 rem, y el conjunto cabe en `100svh` sin recortes.

**Movimiento (movimiento permitido):**
- Pin con scrub de ≈ 0,6 y `end` de ≈ +300 % de la altura de la ventana.
- Línea de tiempo:
  - paso 1 visible al entrar;
  - transición 1→2 (el paso saliente baja a `opacity` .65 y `y` -16 px, no desaparece del todo; el entrante sube de `y` 32 px a 0 y de `opacity` 0 a 1);
  - igual de 2→3 y 3→4;
  - `scaleX` del indicador de 0,25 a 1.
- Al terminar, el pin se libera y el scroll sigue hacia Menú sin salto ni hueco.
- **Atención:** los pasos atenuados se mantienen en `opacity` .65 como mínimo, para conservar el contraste (≥ 4,5:1). Los que aún no se revelan están ocultos por el código de animación, no por CSS.

**Variante reduced motion:**
- Sin pin y sin altura de `100svh`.
- Los cuatro pasos se apilan en vertical, cada uno con su ilustración, título y frase, con altura natural y separados por una línea fina.
- El indicador de progreso no se muestra.
- Todo es visible de inmediato.

**Estados:** vacío y error igual que arriba. Si el script falla, los cuatro pasos se muestran apilados porque el CSS base no los oculta ni los superpone. El apilado es el estado por defecto, y la superposición solo la aplica el código de animación al activar el pin.

**Decisión de diseño:** la clase de superposición (`.proceso--pin`) la añade solo el código de animación. El CSS base mantiene los pasos apilados. Así se respeta la restricción 8 de la spec.

### 3.4 Menú (`#menu`)
**Objetivo:** que el visitante vea qué hay y cuánto cuesta.

**Fondo:** espresso (continuidad con Proceso) con grano de CSS.

**Contenido:**
- `h2` «Menú» y una frase breve opcional.
- Tres grupos, cada uno con `h3` («Bebidas calientes», «Bebidas frías», «Repostería») y una línea decorativa dorada.
- Cada grupo es un `ul` con 4 `li`, uno por producto, **12 en total**.

**Tarjeta de producto:**
- Fondo `--color-espresso-elevado`, borde `--color-borde` y radio 8 px.
- Padding de 24 px.
- `h4` con el nombre (serif, crema).
- Descripción de una a dos líneas (crema al 85 %, contraste ≥ 7:1).
- Precio en `--color-dorado-claro`, serif, 1.25 rem, alineado al pie de la tarjeta.
- Formato `$ 8.500` con `Intl.NumberFormat('es-CO')`.
- Sin imágenes, y sin enlaces ni botones dentro de la tarjeta (no son interactivas, así que no reciben foco).
- Una línea punteada dorada separa el nombre del precio en una fila, estilo carta impresa.

**Cuadrícula:**
- 1 columna en < 480 px.
- 2 columnas de 480 a 1023 px.
- 4 columnas desde 1024 px.
- Separación de 24 px entre tarjetas y 64 px entre grupos.
- Las 4 tarjetas de un grupo tienen la misma altura.

**Movimiento:** un ScrollTrigger por grupo (`top 85%`, `once: true`). Las tarjetas entran con `opacity` y `y` de 28 px a 0, 0,6 s, con escalonado de 0,08 s.

**Estados:**
- **Vacío:** si un grupo llegara sin productos, el render lo omite y no deja un encabezado huérfano. Esto es una protección y no es un caso real, porque la prueba 4 exige 4 por grupo.
- **Cargando y error:** como en las otras secciones, no hay red.

### 3.5 Visítanos (`#visitanos`)
**Objetivo:** dar horario, dirección y un canal para escribir.

**Fondo:** crema. Texto espresso y café.

**Contenido:**
- `h2` «Visítanos».
- **Dos columnas en ≥ 768 px** y una columna en móvil:
  - **Horario:** subtítulo `h3` «Horario» y una lista de definición `dl` con una fila por `{ days, hours }`.
    - Los días en negrita y a la izquierda; las horas a la derecha.
    - Línea punteada entre ambos.
    - Separador fino entre filas.
  - **Dirección:** subtítulo `h3` «Dónde estamos», `<address>` con cada línea de `visit.address.lines` y una nota discreta («Datos de ejemplo») que viene de `visit.address.note`.
- **Enlace a WhatsApp**, debajo y a ancho completo en móvil:
  - Botón de fondo dorado-oscuro y texto crema.
  - Icono SVG decorativo (`aria-hidden`).
  - Texto visible: `visit.whatsapp.label` y el número `+57 300 123 4567`.
  - Nombre accesible: «Escríbenos por WhatsApp (se abre en una pestaña nueva)».
  - `href="https://wa.me/573001234567"`, `target="_blank"`, `rel="noopener noreferrer"`.
  - `min-height: 52px`.
- Un motivo gráfico en CSS (grano y un arco dorado) acompaña la sección. No es una foto ni un mapa.

**Movimiento:** fundido de entrada discreto, opcional, con las mismas reglas de reduced motion.

**Estados:** vacío y error igual que arriba. Si `visit.whatsapp.message` no existe, el enlace no añade `?text=`.

### 3.6 Pie de página (`footer`)
- Fondo espresso (más oscuro que Menú, `#1f1008` o `--color-espresso` con un borde superior dorado fino).
- Contenido en una fila (≥ 768 px) o en columna (móvil):
  - marca «Coffe JT» en serif;
  - texto breve (`footer.text`);
  - lista de enlaces a las secciones (`footer.links`) y un enlace «Volver al inicio»;
  - línea final «© {año} Coffe JT» con el año calculado en código.
- Los enlaces son de 44 × 44 px como mínimo.
- Sin animación.

## 4. Reduced motion (resumen visual)

| Elemento | Con movimiento | Con reduced motion |
|---|---|---|
| Inicio | Entrada escalonada | Visible de inmediato |
| Vapor de la taza | Oscilación CSS | Estático |
| Historia | Aparece por partes | Todo visible |
| Proceso | Pin con 4 pasos superpuestos | 4 pasos apilados, sin pin, sin `100svh` |
| Menú | Tarjetas escalonadas | 12 tarjetas visibles |
| Scroll a sección | Suave | Instantáneo |

- Ninguna regla de CSS base oculta contenido.
- El cambio de preferencia en vivo revierte todo y deja el contenido visible, sin recargar.

## 5. Estados globales

- **Cargando:** el contenido se pinta de forma síncrona desde `content`, sin red. No hay spinners ni esqueletos. Con JavaScript desactivado se ve un mensaje en `<noscript>`.
- **Vacío:** ninguna sección depende de datos externos. Un grupo o lista sin elementos no se pinta, y la prueba de forma de datos evita que ocurra.
- **Error de render:** si el render lanza una excepción, `main` muestra un mensaje de respaldo: «No pudimos mostrar esta página. Recarga e inténtalo de nuevo». Va dentro de `role="alert"`, con un botón «Recargar» (`location.reload()`) y el enlace de WhatsApp si existen los datos.
- **Sin red / sin datos de WhatsApp:** la página funciona, porque no hay llamadas de red.
- **Hover, foco y activo:**
  - Enlaces del encabezado: subrayado dorado en hover y foco con contorno.
  - Botones: cambian el tono de fondo.
  - Tarjetas: sin estado de hover obligatorio (la spec deja el hover elaborado para después).

## 6. Accesibilidad (lista de comprobación)

- `lang="es"`, un solo `h1` y encabezados sin saltos: h1 → h2 → h3 → h4.
- Cada `section` con `aria-labelledby`. Las ilustraciones SVG con `aria-hidden="true"`.
- Listas semánticas: `ul` en los grupos del menú, `ol` en los pasos y `dl` en el horario.
- «Saltar al contenido» como primer enlace, que apunta a `#contenido` (el `main`, con `tabindex="-1"`).
- Contraste según la tabla de la sección 1. El dorado sobre crema solo se usa en elementos decorativos.
- Objetivos táctiles ≥ 44 × 44 px (los enlaces del encabezado, el botón hamburguesa de 48 px, los botones primarios y los enlaces del pie).
- Foco visible de 3 px en todos los interactivos, con desfase de 3 px.
- El menú móvil usa `inert` en `main` y `footer`, y devuelve el foco con Escape.
- No hay contenido que dependa del hover.
- El texto se puede ampliar al 200 % sin perder contenido ni producir scroll horizontal.
- Sin `autoplay` ni parpadeos. Se respeta la preferencia de movimiento.
- El enlace externo avisa que abre en pestaña nueva.

## 7. Maqueta y pantallas de Stitch

Generé en Stitch las pantallas de escritorio de las cinco vistas distintas del recorrido. Son referencia de composición; el diseño final lo fijan los tokens de este documento:

1. Inicio (hero, con encabezado).
2. Nuestra historia y Del grano a la taza.
3. Menú.
4. Visítanos y pie de página.

La vista móvil, con el menú hamburguesa abierto, no se generó en Stitch, porque la tarea pide solo pantallas de escritorio. Queda descrita en la sección 2: panel bajo el encabezado, enlaces en columna de 56 px y botón con icono de cierre.

**Diferencias entre Stitch y este diseño:**
- Stitch usa Libre Caslon Text y DM Sans. Producción usa la pila del sistema (S6).
- En Stitch, Historia y Proceso aparecen en una sola captura. En producción son secciones distintas, y el Proceso está fijado con pin.
- El indicador de progreso de Stitch tiene los 4 tramos separados. En producción es una barra continua con 4 marcas.
- Stitch no puede mostrar la superposición de pasos ni el pin. Se describen aquí.

## 8. Puntos para revisar

- Los textos de ejemplo del Inicio, la historia y el proceso son propuestas. Los define el archivo de datos y Johan los puede cambiar.
- El dorado sobre crema no se usa para texto. Si Johan lo pide, hay que usar `--color-dorado-oscuro` (5,8:1).
- El scroll-spy con `aria-current` es opcional y no entra en la spec. Lo dejo propuesto, sin obligación.
- Pruebas e2e en navegador real (para medir pin, 320 px y foco) siguen en «puede esperar» según la spec. Las recomiendo, pero no las construyo.

## 9. Punto de control

- **Estados:** carga, vacío y error están definidos en la sección 5 y se repiten por pantalla.
- **Contraste AA:** verificado en la tabla de la sección 1. Los pares dorado sobre espresso, texto sobre botones y texto sobre crema superan 4,5:1. El único par que no cumple, dorado sobre crema, queda prohibido para texto.
- **Tamaños:** áreas táctiles de al menos 44 × 44 px, texto de al menos 14 px y cuerpo de 16 px.
- **No revisé** las capturas de Stitch con herramienta de contraste. Los valores de contraste son cálculo manual con la fórmula WCAG. Brayan debe repetirlos con una prueba automática (criterio 28).

## Pantallas de Stitch

### Inicio (hero)

![Inicio (hero)](pantalla-1.png)

### Nuestra historia y Del grano a la taza

![Nuestra historia y Del grano a la taza](pantalla-2.png)

### Menú

![Menú](pantalla-3.png)

### Visítanos y pie de página

![Visítanos y pie de página](pantalla-4.png)
