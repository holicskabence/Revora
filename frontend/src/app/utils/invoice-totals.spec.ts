import { InvoiceDiscount, InvoiceLine } from '../models/invoice';
import { calculateInvoiceTotals, isDiscountWithinSubtotal, lineAmount } from './invoice-totals';

const NO_DISCOUNT: InvoiceDiscount = { kind: 'percent', value: 0 };

function aLine(overrides: Partial<InvoiceLine> = {}): InvoiceLine {
  return { description: 'Growth plan', quantity: 1, unitPrice: 100, taxRate: 0, ...overrides };
}

function mixedLines(): InvoiceLine[] {
  return [aLine({ quantity: 2, unitPrice: 100, taxRate: 27 }), aLine({ quantity: 1, unitPrice: 50, taxRate: 0 })];
}

describe('lineAmount', () => {
  it('lineAmount_FractionalPrice_RoundsToCents', () => {
    const amount = lineAmount({ quantity: 3, unitPrice: 0.333 });

    expect(amount).toBe(1);
  });
});

describe('calculateInvoiceTotals', () => {
  it('calculateInvoiceTotals_NoDiscount_AddsTaxPerLine', () => {
    const totals = calculateInvoiceTotals(mixedLines(), NO_DISCOUNT);

    expect(totals).toEqual({ subtotal: 250, discount: 0, tax: 54, total: 304 });
  });

  it('calculateInvoiceTotals_PercentDiscount_TaxesTheDiscountedAmount', () => {
    const totals = calculateInvoiceTotals(mixedLines(), { kind: 'percent', value: 10 });

    expect(totals).toEqual({ subtotal: 250, discount: 25, tax: 48.6, total: 273.6 });
  });

  it('calculateInvoiceTotals_AmountDiscount_SpreadsDiscountOverLines', () => {
    const totals = calculateInvoiceTotals(mixedLines(), { kind: 'amount', value: 50 });

    expect(totals).toEqual({ subtotal: 250, discount: 50, tax: 43.2, total: 243.2 });
  });

  it('calculateInvoiceTotals_CentAmounts_RoundsTaxToCents', () => {
    const totals = calculateInvoiceTotals([aLine({ quantity: 3, unitPrice: 19.99, taxRate: 27 })], NO_DISCOUNT);

    expect(totals).toEqual({ subtotal: 59.97, discount: 0, tax: 16.19, total: 76.16 });
  });

  it('calculateInvoiceTotals_NoLines_ReturnsZeros', () => {
    const totals = calculateInvoiceTotals([], { kind: 'amount', value: 0 });

    expect(totals).toEqual({ subtotal: 0, discount: 0, tax: 0, total: 0 });
  });
});

describe('isDiscountWithinSubtotal', () => {
  it('isDiscountWithinSubtotal_PercentOverHundred_ReturnsFalse', () => {
    const withinSubtotal = isDiscountWithinSubtotal(500, { kind: 'percent', value: 120 });

    expect(withinSubtotal).toBe(false);
  });

  it('isDiscountWithinSubtotal_AmountAboveSubtotal_ReturnsFalse', () => {
    const withinSubtotal = isDiscountWithinSubtotal(500, { kind: 'amount', value: 500.01 });

    expect(withinSubtotal).toBe(false);
  });

  it('isDiscountWithinSubtotal_AmountEqualToSubtotal_ReturnsTrue', () => {
    const withinSubtotal = isDiscountWithinSubtotal(500, { kind: 'amount', value: 500 });

    expect(withinSubtotal).toBe(true);
  });
});
