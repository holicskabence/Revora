import { FormControl, FormGroup } from '@angular/forms';
import { INVOICE_PAYMENT_OPTIONS, InvoicePaymentOption } from '../models/invoice';
import { atLeastOneCheckedValidator } from './selection-validators';

export type PaymentOptionsForm = FormGroup<Record<InvoicePaymentOption, FormControl<boolean>>>;

export function createPaymentOptionsForm(selected: readonly InvoicePaymentOption[]): PaymentOptionsForm {
  const optionControl = (option: InvoicePaymentOption) => new FormControl(selected.includes(option), { nonNullable: true });
  return new FormGroup(
    {
      card: optionControl('card'),
      bankTransfer: optionControl('bankTransfer'),
      directDebit: optionControl('directDebit'),
    },
    { validators: atLeastOneCheckedValidator },
  );
}

export function selectedPaymentOptions(value: Readonly<Record<InvoicePaymentOption, boolean>>): InvoicePaymentOption[] {
  return INVOICE_PAYMENT_OPTIONS.filter(option => value[option]);
}
