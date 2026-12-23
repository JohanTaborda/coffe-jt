/**
 * Contenido de la landing de Coffe JT.
 *
 * Aquí viven TODOS los textos visibles, los productos con sus precios, el
 * horario, la dirección y el número de WhatsApp. El HTML solo aporta la
 * estructura; el código renderiza esto.
 *
 * IMPORTANTE: todos los datos son de EJEMPLO (ficticios) hasta que Johan
 * entregue los definitivos.
 */

export type ProcessStepId = 'origen' | 'tostion' | 'preparacion' | 'servicio';

export interface NavItem {
  /** Coincide con el id de la sección a la que lleva. */
  id: string;
  label: string;
}

export interface MenuItem {
  name: string;
  description: string;
  /** Precio en pesos colombianos (COP), entero positivo. Se formatea al mostrarlo. */
  price: number;
}

export interface MenuGroup {
  id: 'calientes' | 'frias' | 'reposteria';
  title: string;
  items: MenuItem[];
}

export interface ProcessStep {
  id: ProcessStepId;
  title: string;
  text: string;
}

export interface ScheduleRow {
  days: string;
  hours: string;
}

export interface FooterLink {
  label: string;
  targetId: string;
}

export interface Content {
  site: { name: string; title: string; description: string };
  skipLinkLabel: string;
  nav: NavItem[];
  hero: { title: string; tagline: string; cta: { label: string; targetId: string } };
  story: { heading: string; paragraphs: string[] };
  process: { heading: string; intro: string; steps: ProcessStep[] };
  menu: { heading: string; groups: MenuGroup[] };
  visit: {
    heading: string;
    scheduleHeading: string;
    addressHeading: string;
    schedule: ScheduleRow[];
    address: { lines: string[]; note?: string };
    whatsapp: {
      /** Solo dígitos con indicativo de país, sin «+». */
      number: string;
      displayNumber: string;
      label: string;
      message?: string;
    };
  };
  footer: { text: string; links: FooterLink[] };
  /** Textos de interfaz (botones, etiquetas accesibles, mensajes de respaldo). */
  ui: {
    menuOpenLabel: string;
    menuCloseLabel: string;
    navLabel: string;
    newTabHint: string;
    backToTopLabel: string;
    fallbackMessage: string;
    reloadLabel: string;
  };
}

export const content: Content = {
  site: {
    name: 'Coffe JT',
    title: 'Coffe JT — Cafetería de especialidad',
    description:
      'Coffe JT es una cafetería de especialidad: café de origen colombiano tostado en lotes pequeños, bebidas frías y calientes y repostería hecha cada día.',
  },
  skipLinkLabel: 'Saltar al contenido',
  nav: [
    { id: 'inicio', label: 'Inicio' },
    { id: 'historia', label: 'Nuestra historia' },
    { id: 'proceso', label: 'Del grano a la taza' },
    { id: 'menu', label: 'Menú' },
    { id: 'visitanos', label: 'Visítanos' },
  ],
  hero: {
    title: 'Coffe JT',
    tagline: 'Café de especialidad, tostado con calma y servido con cariño.',
    cta: { label: 'Ver el menú', targetId: 'menu' },
  },
  story: {
    heading: 'Nuestra historia',
    paragraphs: [
      'Coffe JT nació en una cocina pequeña, con un tostador usado y mucha curiosidad.',
      'Trabajamos de la mano con familias caficultoras del Huila y Nariño, y pagamos un precio justo por cada cosecha.',
      'Hoy tostamos en lotes pequeños para que cada taza sepa a su origen.',
    ],
  },
  process: {
    heading: 'Del grano a la taza',
    intro: 'Cuatro pasos cuidados, desde la finca hasta tu mesa.',
    steps: [
      {
        id: 'origen',
        title: 'Origen',
        text: 'Elegimos granos de fincas de altura, cosechados a mano cuando la cereza está en su punto.',
      },
      {
        id: 'tostion',
        title: 'Tostión',
        text: 'Tostamos cada lote con paciencia para resaltar sus notas de panela, cacao y frutas.',
      },
      {
        id: 'preparacion',
        title: 'Preparación',
        text: 'Molemos al momento y medimos agua, temperatura y tiempo para una extracción limpia.',
      },
      {
        id: 'servicio',
        title: 'Servicio',
        text: 'Servimos tu taza recién hecha, con una sonrisa y el tiempo que quieras para disfrutarla.',
      },
    ],
  },
  menu: {
    heading: 'Menú',
    groups: [
      {
        id: 'calientes',
        title: 'Bebidas calientes',
        items: [
          { name: 'Espresso doble', description: 'Intenso y dulce, con crema espesa y final largo.', price: 5500 },
          { name: 'Cappuccino de la casa', description: 'Espresso con leche texturizada y espuma sedosa.', price: 8500 },
          { name: 'Latte de panela y canela', description: 'Suave y reconfortante, endulzado con panela.', price: 9500 },
          { name: 'Chocolate santafereño', description: 'Chocolate espeso de cacao colombiano, para mojar pan.', price: 9000 },
        ],
      },
      {
        id: 'frias',
        title: 'Bebidas frías',
        items: [
          { name: 'Cold brew de 18 horas', description: 'Extracción en frío, limpio y refrescante, servido con hielo.', price: 10000 },
          { name: 'Limonada con espresso', description: 'Limón fresco, hierbabuena y un shot de espresso.', price: 11000 },
          { name: 'Frappé de caramelo salado', description: 'Café helado batido con caramelo y una pizca de sal.', price: 13000 },
          { name: 'Tónica de espresso', description: 'Agua tónica, espresso y una rodaja de naranja.', price: 12000 },
        ],
      },
      {
        id: 'reposteria',
        title: 'Repostería',
        items: [
          { name: 'Croissant de mantequilla', description: 'Hojaldrado y dorado, horneado cada mañana.', price: 7500 },
          { name: 'Torta de zanahoria', description: 'Húmeda, con nueces y glaseado de queso crema.', price: 9500 },
          { name: 'Brownie de cacao', description: 'Denso y chocolatoso, con un toque de sal marina.', price: 7000 },
          { name: 'Galleta de avena y arándanos', description: 'Crujiente por fuera y suave por dentro.', price: 5500 },
        ],
      },
    ],
  },
  visit: {
    heading: 'Visítanos',
    scheduleHeading: 'Horario',
    addressHeading: 'Dónde estamos',
    schedule: [
      { days: 'Lunes a viernes', hours: '7:00 a. m. – 7:00 p. m.' },
      { days: 'Sábados', hours: '8:00 a. m. – 8:00 p. m.' },
      { days: 'Domingos y festivos', hours: '9:00 a. m. – 5:00 p. m.' },
    ],
    address: {
      lines: ['Carrera 99 # 99-99, local 1', 'Barrio Ejemplo', 'Ciudad de Ejemplo, Colombia'],
      note: 'Datos de ejemplo',
    },
    whatsapp: {
      number: '573001234567',
      displayNumber: '+57 300 123 4567',
      label: 'Escríbenos por WhatsApp',
      message: 'Hola, quisiera más información sobre Coffe JT.',
    },
  },
  footer: {
    text: 'Café de especialidad hecho con calma.',
    links: [
      { label: 'Nuestra historia', targetId: 'historia' },
      { label: 'Menú', targetId: 'menu' },
      { label: 'Visítanos', targetId: 'visitanos' },
    ],
  },
  ui: {
    menuOpenLabel: 'Abrir menú de navegación',
    menuCloseLabel: 'Cerrar menú de navegación',
    navLabel: 'Principal',
    newTabHint: '(se abre en una pestaña nueva)',
    backToTopLabel: 'Volver al inicio',
    fallbackMessage: 'No pudimos mostrar esta página. Recarga e inténtalo de nuevo.',
    reloadLabel: 'Recargar',
  },
};

export default content;
