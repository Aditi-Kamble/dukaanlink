import { describe, it, expect } from 'vitest';
import { buildWhatsAppMessage, buildWhatsAppUrl } from './whatsapp';

const labels = {
  title: 'New order for Meena Bakery',
  customer: 'Customer',
  total: 'Total',
  note: 'Note',
  footer: 'Sent via DukaanLink',
};

const items = [
  { id: 'p1', name: 'Chocolate Cake', price: 650, quantity: 2 },
  { id: 'p2', name: 'Butter Cookies', price: 220, quantity: 1 },
];

describe('buildWhatsAppMessage', () => {
  it('lists the items with quantity, the total and the footer', () => {
    const message = buildWhatsAppMessage({
      customerName: ' Rahul ',
      note: '',
      items,
      totalPrice: 1520,
      labels,
    });
    const lines = message.split('\n');

    expect(lines[0]).toBe('*New order for Meena Bakery*');
    expect(lines).toContain('Customer: Rahul');
    expect(message).toContain('1. Chocolate Cake x 2 = ');
    expect(message).toContain('1,300');
    expect(message).toContain('2. Butter Cookies x 1 = ');
    expect(message).toContain('*Total: ');
    expect(message).toContain('1,520');
    expect(lines.at(-1)).toBe('Sent via DukaanLink');
  });

  it('adds the note only when it is not empty', () => {
    const withNote = buildWhatsAppMessage({
      customerName: 'Rahul', note: ' Deliver after 5 PM ', items, totalPrice: 1520, labels,
    });
    const withoutNote = buildWhatsAppMessage({
      customerName: 'Rahul', note: '   ', items, totalPrice: 1520, labels,
    });

    expect(withNote).toContain('Note: Deliver after 5 PM');
    expect(withoutNote).not.toContain('Note:');
  });

  it('uses the labels it is given, so it works in any language', () => {
    const message = buildWhatsAppMessage({
      customerName: 'Rahul',
      note: '',
      items,
      totalPrice: 1520,
      labels: { ...labels, customer: 'ग्राहक', total: 'एकूण' },
    });

    expect(message).toContain('ग्राहक: Rahul');
    expect(message).toContain('*एकूण: ');
  });
});

describe('buildWhatsAppUrl', () => {
  it('keeps only the digits of the phone number', () => {
    const url = buildWhatsAppUrl('+91 98765-43210', 'hi');
    expect(url.startsWith('https://wa.me/919876543210?text=')).toBe(true);
  });

  it('encodes the message so it decodes back to the original', () => {
    const message = 'Order & note\n₹650 *bold*';
    const url = buildWhatsAppUrl('919876543210', message);

    expect(url).not.toContain('\n');
    expect(decodeURIComponent(url.split('?text=')[1])).toBe(message);
  });
});