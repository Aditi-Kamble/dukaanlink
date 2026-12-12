import { formatPrice } from './formatPrice';

export function buildWhatsAppMessage({
  storeName,
  customerName,
  note,
  items,
  totalPrice,
}) {
  const lines = items.map(
    (item, index) =>
      `${index + 1}. ${item.name} x ${item.quantity} = ${formatPrice(
        item.price * item.quantity
      )}`
  );

  const parts = [
    `*New order for ${storeName}*`,
    '',
    `Customer: ${customerName.trim()}`,
    '',
    ...lines,
    '',
    `*Total: ${formatPrice(totalPrice)}*`,
  ];

  if (note.trim() !== '') {
    parts.push('', `Note: ${note.trim()}`);
  }

  parts.push('', 'Sent via DukaanLink');

  return parts.join('\n');
}

export function buildWhatsAppUrl(phoneNumber, message) {
  const digits = phoneNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}