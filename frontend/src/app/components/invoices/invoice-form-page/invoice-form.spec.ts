import { InvoiceDefaults } from '../../../models/invoice';
import { createInvoiceForm, createLineForm, toInvoiceContent } from './invoice-form';

const ISSUED_ON = '2026-12-04';

function someDefaults(overrides: Partial<InvoiceDefaults> = {}): InvoiceDefaults {
  return {
    numberPrefix: 'INV-2026-',
    paymentTerm: 'net14',
    taxRate: 27,
    paymentOptions: ['card'],
    remindersEnabled: true,
    notes: 'Thank you.',
    footer: 'Revora Labs Ltd.',
    ...overrides,
  };
}

function aFilledForm() {
  const form = createInvoiceForm(someDefaults(), ISSUED_ON);
  form.patchValue({ customerName: 'Orbit Freight', customerEmail: 'ap@orbitfreight.co' });
  form.controls.lines.at(0).patchValue({ description: 'Growth plan, monthly', unitPrice: 149 });
  return form;
}

describe('createInvoiceForm', () => {
  it('createInvoiceForm_Defaults_SetsDueDateFromPaymentTerm', () => {
    const form = createInvoiceForm(someDefaults({ paymentTerm: 'net30' }), ISSUED_ON);

    expect(form.controls.dueOn.value).toBe('2027-01-03');
  });

  it('createInvoiceForm_FilledIn_IsValid', () => {
    const form = aFilledForm();

    expect(form.valid).toBe(true);
  });

  it('createInvoiceForm_AmountDiscountAboveSubtotal_ReportsDiscountTooHigh', () => {
    const form = aFilledForm();

    form.patchValue({ discountKind: 'amount', discountValue: 200 });

    expect(form.hasError('discountTooHigh')).toBe(true);
  });

  it('createInvoiceForm_NoPaymentOption_IsInvalid', () => {
    const form = aFilledForm();

    form.controls.paymentOptions.patchValue({ card: false, bankTransfer: false, directDebit: false });

    expect(form.controls.paymentOptions.hasError('required')).toBe(true);
  });
});

describe('toInvoiceContent', () => {
  it('toInvoiceContent_FilledForm_TrimsTextAndKeepsCheckedPaymentOptions', () => {
    const form = aFilledForm();
    form.patchValue({ customerEmail: '  AP@OrbitFreight.co ', paymentOptions: { card: false, bankTransfer: true, directDebit: true } });

    const content = toInvoiceContent(form.getRawValue(), 'INV-2026-0149', null);

    expect(content.customerEmail).toBe('ap@orbitfreight.co');
    expect(content.paymentOptions).toEqual(['bankTransfer', 'directDebit']);
    expect(content.customerId).toBeNull();
  });

  it('toInvoiceContent_EmptyNumbers_TreatsThemAsZero', () => {
    const form = aFilledForm();
    form.controls.lines.push(createLineForm({ quantity: undefined }));
    form.controls.lines.at(1).patchValue({ quantity: null, unitPrice: null, taxRate: null });

    const content = toInvoiceContent(form.getRawValue(), 'INV-2026-0149', null);

    expect(content.lines[1]).toEqual({ description: '', quantity: 0, unitPrice: 0, taxRate: 0 });
  });
});
