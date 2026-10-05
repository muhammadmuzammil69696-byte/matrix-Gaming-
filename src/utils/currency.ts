/**
 * Formats a numeric price into strict Pakistani Rupees representation.
 * PRD Requirement: strictly formatted as `Rs. 485,000`
 */
export function formatPKR(amount: number): string {
  if (isNaN(amount) || amount === null || amount === undefined) {
    return 'Rs. 0';
  }
  const formattedNumber = Math.round(amount).toLocaleString('en-PK');
  return `Rs. ${formattedNumber}`;
}

export function parsePKR(priceString: string): number {
  const clean = priceString.replace(/[^0-9]/g, '');
  return parseInt(clean, 10) || 0;
}
