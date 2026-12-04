import { FormArray, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { BillingDetails } from '../../../models/customer';
import {
  DiscountKind,
  INVOICE_PAYMENT_OPTIONS,
  InvoiceContent,
  InvoiceDefaults,
  InvoiceLine,
  InvoicePaymentOption,
  PAYMENT_TERM_DAYS,
  PaymentTerm,
} from '../../../models/invoice';
import { addDays } from '../../../utils/calendar';
import { dateNotBeforeValidator } from '../../../utils/date-validators';
import { calculateInvoiceTotals, isDiscountWithinSubtotal } from '../../../utils/invoice-totals';
import { atLeastOneCheckedValidator } from '../../../utils/selection-validators';

const MAX_NAME_LENGTH = 120;
const MAX_DESCRIPTION_LENGTH = 200;
const MAX_REFERENCE_LENGTH = 60;
const MAX_NOTE_LENGTH = 1000;
const MIN_QUANTITY = 0.01;
const MAX_TAX_RATE = 100;
export const DEFAULT_LINE_QUANTITY = 1;

export type InvoiceLineForm = FormGroup<{
  description: FormControl<string>;
  quantity: FormControl<number | null>;
  unitPrice: FormControl<number | null>;
  taxRate: FormControl<number | null>;
}>;

export type InvoiceForm = ReturnType<typeof createInvoiceForm>;
export type InvoiceFormValue = ReturnType<InvoiceForm['getRawValue']>;
export type InvoiceLineFormValue = ReturnType<InvoiceLineForm['getRawValue']>;

export function createLineForm(line: Partial<InvoiceLineFormValue> = {}): InvoiceLineForm {
  return new FormGroup({
    description: new FormControl(line.description ?? '', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(MAX_DESCRIPTION_LENGTH)],
    }),
    quantity: new FormControl<number | null>(line.quantity ?? DEFAULT_LINE_QUANTITY, [Validators.required, Validators.min(MIN_QUANTITY)]),
    unitPrice: new FormControl<number | null>(line.unitPrice ?? null, [Validators.required, Validators.min(0)]),
    taxRate: new FormControl<number | null>(line.taxRate ?? 0, [Validators.required, Validators.min(0), Validators.max(MAX_TAX_RATE)]),
  });
}

export function createInvoiceForm(defaults: InvoiceDefaults, issuedOn: string) {
  const form = new FormGroup(
    {
      customerId: new FormControl('', { nonNullable: true }),
      customerName: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(MAX_NAME_LENGTH)] }),
      customerEmail: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
      issuedOn: new FormControl(issuedOn, { nonNullable: true, validators: [Validators.required] }),
      paymentTerm: new FormControl<PaymentTerm>(defaults.paymentTerm, { nonNullable: true }),
      dueOn: new FormControl(
        { value: addDays(issuedOn, PAYMENT_TERM_DAYS[defaults.paymentTerm]), disabled: true },
        { nonNullable: true, validators: [Validators.required] },
      ),
      reference: new FormControl('', { nonNullable: true, validators: [Validators.maxLength(MAX_REFERENCE_LENGTH)] }),
      lines: new FormArray([createLineForm({ taxRate: defaults.taxRate })], [Validators.minLength(1)]),
      discountKind: new FormControl<DiscountKind>('percent', { nonNullable: true }),
      discountValue: new FormControl<number | null>(0, [Validators.min(0)]),
      paymentOptions: new FormGroup(
        {
          card: paymentOptionControl(defaults, 'card'),
          bankTransfer: paymentOptionControl(defaults, 'bankTransfer'),
          directDebit: paymentOptionControl(defaults, 'directDebit'),
        },
        { validators: atLeastOneCheckedValidator },
      ),
      remindersEnabled: new FormControl(defaults.remindersEnabled, { nonNullable: true }),
      notes: new FormControl(defaults.notes, { nonNullable: true, validators: [Validators.maxLength(MAX_NOTE_LENGTH)] }),
      footer: new FormControl(defaults.footer, { nonNullable: true, validators: [Validators.maxLength(MAX_NOTE_LENGTH)] }),
      memo: new FormControl('', { nonNullable: true, validators: [Validators.maxLength(MAX_NOTE_LENGTH)] }),
    },
    { validators: dateNotBeforeValidator('issuedOn', 'dueOn') },
  );
  form.addValidators(() => discountError(form.getRawValue()));
  form.updateValueAndValidity({ emitEvent: false });
  return form;
}

export function toInvoiceContent(value: InvoiceFormValue, number: string, billTo: BillingDetails | null): InvoiceContent {
  return {
    number,
    customerId: value.customerId === '' ? null : value.customerId,
    customerName: value.customerName.trim(),
    customerEmail: value.customerEmail.trim().toLowerCase(),
    billTo,
    issuedOn: value.issuedOn,
    paymentTerm: value.paymentTerm,
    dueOn: value.dueOn,
    reference: value.reference.trim(),
    lines: value.lines.map(toInvoiceLine),
    discount: { kind: value.discountKind, value: value.discountValue ?? 0 },
    paymentOptions: INVOICE_PAYMENT_OPTIONS.filter(option => value.paymentOptions[option]),
    remindersEnabled: value.remindersEnabled,
    notes: value.notes.trim(),
    footer: value.footer.trim(),
    memo: value.memo.trim(),
  };
}

function toInvoiceLine(line: InvoiceLineFormValue): InvoiceLine {
  return {
    description: line.description.trim(),
    quantity: line.quantity ?? 0,
    unitPrice: line.unitPrice ?? 0,
    taxRate: line.taxRate ?? 0,
  };
}

function paymentOptionControl(defaults: InvoiceDefaults, option: InvoicePaymentOption): FormControl<boolean> {
  return new FormControl(defaults.paymentOptions.includes(option), { nonNullable: true });
}

function discountError(value: InvoiceFormValue): ValidationErrors | null {
  const discount = { kind: value.discountKind, value: value.discountValue ?? 0 };
  const { subtotal } = calculateInvoiceTotals(value.lines.map(toInvoiceLine), { kind: 'amount', value: 0 });
  return isDiscountWithinSubtotal(subtotal, discount) ? null : { discountTooHigh: true };
}
