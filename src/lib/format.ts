const group = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
const whole = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

/** 1234567.5 -> "1,234,567.5" */
export const num = (n: number) => group.format(n);

/** 1234567.4 -> "LKR 1,234,567" (amounts shown to the rupee). */
export const lkr = (n: number, label = 'LKR') => `${label} ${whole.format(Math.round(n))}`;

/** Parse what people type: "150,000", "Rs. 150000", "1.5e5" is not accepted. Returns NaN when empty or invalid. */
export function parseAmount(input: string): number {
  const cleaned = input.replace(/rs\.?|lkr|,|\s/gi, '');
  if (!/^\d+(\.\d{0,2})?$/.test(cleaned)) return NaN;
  return Number(cleaned);
}

/** Round to cents, avoiding float drift (0.1 + 0.2). */
export const cents = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;
