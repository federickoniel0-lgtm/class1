export function formatGbp(amount: number): string {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function calculateUkVatBreakdown(grossAmount: number): {
  net: number;
  vat: number;
  gross: number;
} {
  const net = grossAmount / 1.2;
  const vat = grossAmount - net;
  return {
    net,
    vat,
    gross: grossAmount,
  };
}

export const FREE_UK_SHIPPING_THRESHOLD = 25;
export const STANDARD_UK_SHIPPING_GBP = 3.49;
