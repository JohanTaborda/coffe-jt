import { describe, it, expect } from 'vitest';
import { formatPrice } from '../src/lib/format';
import { buildWhatsAppUrl } from '../src/lib/whatsapp';
import { norm } from './helpers';

describe('Formato y enlaces (criterios 7 y 8)', () => {
  it('criterio 7: formatea pesos colombianos sin decimales', () => {
    expect(norm(formatPrice(8500))).toBe('$ 8.500');
    expect(norm(formatPrice(12000))).toBe('$ 12.000');
    expect(formatPrice(8500)).not.toMatch(/[,]\d{2}$/);
  });

  it('criterio 8: el enlace de WhatsApp usa wa.me con solo dígitos', () => {
    expect(buildWhatsAppUrl('573001234567')).toBe('https://wa.me/573001234567');
  });

  it('criterio 8: el mensaje se añade codificado', () => {
    const msg = 'Hola, quiero reservar & preguntar';
    expect(buildWhatsAppUrl('573001234567', msg)).toBe(`https://wa.me/573001234567?text=${encodeURIComponent(msg)}`);
  });
});
