import { formatPrice } from './formatPrice';

// Labels bahercun yetat: function bhashe shi nirpeksha ani test karayla sopa
export function buildWhatsAppMessage({
  customerName,
  note,
  items,
  totalPrice,
  labels,
}) {
  const lines = items.map(
    (item, index) =>
      `${index + 1}. ${item.name} x ${item.quantity} = ${formatPrice(
        item.price * item.quantity
      )}`
  );

  const parts = [
    `*${labels.title}*`,
    '',
    `${labels.customer}: ${customerName.trim()}`,
    '',
    ...lines,
    '',
    `*${labels.total}: ${formatPrice(totalPrice)}*`,
  ];

  if (note.trim() !== '') {
    parts.push('', `${labels.note}: ${note.trim()}`);
  }

  parts.push('', labels.footer);

  return parts.join('\n');
}

export function buildWhatsAppUrl(phoneNumber, message) {
  const digits = phoneNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}