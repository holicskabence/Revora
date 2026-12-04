import { InvoiceDiscount, InvoiceLine, InvoiceTotals } from '../models/invoice';

const CENTS_PER_UNIT = 100;
const PERCENT = 100;

export function roundToCents(amount: number): number {
  return Math.round((amount + Number.EPSILON) * CENTS_PER_UNIT) / CENTS_PER_UNIT;
}

export function lineAmount(line: Pick<InvoiceLine, 'quantity' | 'unitPrice'>): number {
  return roundToCents(line.quantity * line.unitPrice);
}

export function discountAmount(subtotal: number, discount: InvoiceDiscount): number {
  return roundToCents(discount.kind === 'percent' ? (subtotal * discount.value) / PERCENT : discount.value);
}

export function calculateInvoiceTotals(lines: readonly InvoiceLine[], discount: InvoiceDiscount): InvoiceTotals {
  const subtotal = roundToCents(lines.reduce((sum, line) => sum + lineAmount(line), 0));
  const discountTotal = discountAmount(subtotal, discount);
  const taxableShare = subtotal === 0 ? 0 : (subtotal - discountTotal) / subtotal;
  const tax = roundToCents(lines.reduce((sum, line) => sum + (lineAmount(line) * taxableShare * line.taxRate) / PERCENT, 0));
  return { subtotal, discount: discountTotal, tax, total: roundToCents(subtotal - discountTotal + tax) };
}

export function isDiscountWithinSubtotal(subtotal: number, discount: InvoiceDiscount): boolean {
  return discount.kind === 'percent' ? discount.value <= PERCENT : discount.value <= subtotal;
}
