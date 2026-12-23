/**
 * Construye el enlace https://wa.me/<número>. Deja solo los dígitos del
 * número y, si hay mensaje, lo añade codificado en `?text=`.
 */
export function buildWhatsAppUrl(number: string, message?: string): string {
  const digits = number.replace(/\D/g, '');
  if (digits === '') {
    throw new Error('El número de WhatsApp no tiene dígitos.');
  }
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
