export function formatPrice(price?: number) {
  if (!price) return '';

  const BRLFormatter = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  return BRLFormatter.format(price);
}
