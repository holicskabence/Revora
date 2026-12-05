import { nextInvoiceNumber } from './invoice-number';

describe('nextInvoiceNumber', () => {
  it('nextInvoiceNumber_ExistingNumbers_ContinuesAfterTheHighest', () => {
    const number = nextInvoiceNumber('INV-2026-', ['INV-2026-0147', 'INV-2026-0148', 'INV-2026-0012']);

    expect(number).toBe('INV-2026-0149');
  });

  it('nextInvoiceNumber_OtherPrefixes_IgnoresThem', () => {
    const number = nextInvoiceNumber('INV-2027-', ['INV-2026-0148']);

    expect(number).toBe('INV-2027-0001');
  });

  it('nextInvoiceNumber_NonNumericSuffix_IgnoresIt', () => {
    const number = nextInvoiceNumber('INV-', ['INV-DRAFT', 'INV-0004']);

    expect(number).toBe('INV-0005');
  });
});
