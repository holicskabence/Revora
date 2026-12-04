import { FormControl, FormGroup, Validators } from '@angular/forms';
import { FixedPaymentTerm, InvoiceDefaults, MAX_INVOICE_NOTE_LENGTH, MAX_TAX_RATE } from '../../../models/invoice';
import { createPaymentOptionsForm, selectedPaymentOptions } from '../../../utils/payment-options-form';

const MAX_PREFIX_LENGTH = 20;
const PREFIX_PATTERN = /^[A-Za-z0-9/_-]+$/;

export type InvoiceDefaultsForm = ReturnType<typeof createInvoiceDefaultsForm>;
export type InvoiceDefaultsFormValue = ReturnType<InvoiceDefaultsForm['getRawValue']>;

export function createInvoiceDefaultsForm(defaults: InvoiceDefaults) {
  return new FormGroup({
    numberPrefix: new FormControl(defaults.numberPrefix, {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(MAX_PREFIX_LENGTH), Validators.pattern(PREFIX_PATTERN)],
    }),
    paymentTerm: new FormControl<FixedPaymentTerm>(defaults.paymentTerm, { nonNullable: true }),
    taxRate: new FormControl<number | null>(defaults.taxRate, [Validators.required, Validators.min(0), Validators.max(MAX_TAX_RATE)]),
    paymentOptions: createPaymentOptionsForm(defaults.paymentOptions),
    remindersEnabled: new FormControl(defaults.remindersEnabled, { nonNullable: true }),
    notes: new FormControl(defaults.notes, { nonNullable: true, validators: [Validators.maxLength(MAX_INVOICE_NOTE_LENGTH)] }),
    footer: new FormControl(defaults.footer, { nonNullable: true, validators: [Validators.maxLength(MAX_INVOICE_NOTE_LENGTH)] }),
  });
}

export function toInvoiceDefaults(value: InvoiceDefaultsFormValue): InvoiceDefaults {
  return {
    numberPrefix: value.numberPrefix.trim(),
    paymentTerm: value.paymentTerm,
    taxRate: value.taxRate ?? 0,
    paymentOptions: selectedPaymentOptions(value.paymentOptions),
    remindersEnabled: value.remindersEnabled,
    notes: value.notes.trim(),
    footer: value.footer.trim(),
  };
}
