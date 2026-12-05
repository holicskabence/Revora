import { InvoiceDefaults } from '../../../models/invoice';
import { createInvoiceDefaultsForm, toInvoiceDefaults } from './invoice-defaults-form';

function someDefaults(overrides: Partial<InvoiceDefaults> = {}): InvoiceDefaults {
  return {
    numberPrefix: 'INV-2026-',
    paymentTerm: 'net14',
    taxRate: 0,
    paymentOptions: ['card', 'bankTransfer'],
    remindersEnabled: true,
    notes: 'Thank you for your business.',
    footer: 'Revora Labs Ltd.',
    ...overrides,
  };
}

describe('createInvoiceDefaultsForm', () => {
  it('createInvoiceDefaultsForm_CurrentDefaults_IsValid', () => {
    const form = createInvoiceDefaultsForm(someDefaults());

    expect(form.valid).toBe(true);
  });

  it('createInvoiceDefaultsForm_PrefixWithSpaces_IsInvalid', () => {
    const form = createInvoiceDefaultsForm(someDefaults({ numberPrefix: 'INV 2026' }));

    expect(form.controls.numberPrefix.hasError('pattern')).toBe(true);
  });

  it('createInvoiceDefaultsForm_TaxRateOverHundred_IsInvalid', () => {
    const form = createInvoiceDefaultsForm(someDefaults({ taxRate: 120 }));

    expect(form.controls.taxRate.hasError('max')).toBe(true);
  });
});

describe('toInvoiceDefaults', () => {
  it('toInvoiceDefaults_EditedForm_ReturnsTrimmedDefaultsWithTheCheckedOptions', () => {
    const form = createInvoiceDefaultsForm(someDefaults());
    form.patchValue({
      notes: '  Pay within two weeks.  ',
      taxRate: 27,
      paymentOptions: { card: false, bankTransfer: true, directDebit: true },
    });

    const defaults = toInvoiceDefaults(form.getRawValue());

    expect(defaults).toEqual(
      someDefaults({ notes: 'Pay within two weeks.', taxRate: 27, paymentOptions: ['bankTransfer', 'directDebit'] }),
    );
  });
});
