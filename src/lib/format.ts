/** Formateador de pesos colombianos, creado una sola vez. */
const copFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

/** Formatea un precio entero en COP, por ejemplo 8500 → «$ 8.500». */
export function formatPrice(price: number): string {
  return copFormatter.format(price);
}
