import { BillingDetails } from './customer';

export const INVOICE_STATUSES = ['draft', 'pending', 'paid', 'overdue'] as const;
export type InvoiceStatus = (typeof INVOICE_STATUSES)[number];

export const INVOICE_STATUS_FILTERS = ['all', ...INVOICE_STATUSES] as const;
export type InvoiceStatusFilter = (typeof INVOICE_STATUS_FILTERS)[number];

export const NEW_INVOICE_STATUSES = ['draft', 'pending'] as const;
export type NewInvoiceStatus = (typeof NEW_INVOICE_STATUSES)[number];

export interface Invoice {
  readonly id: string;
  readonly number: string;
  readonly customerName: string;
  readonly customerEmail: string;
  readonly amount: number;
  readonly issuedOn: string;
  readonly dueOn: string;
  readonly status: InvoiceStatus;
}

export const PAYMENT_TERMS = ['dueOnReceipt', 'net7', 'net14', 'net30', 'net60', 'custom'] as const;
export type PaymentTerm = (typeof PAYMENT_TERMS)[number];
export type FixedPaymentTerm = Exclude<PaymentTerm, 'custom'>;
export const FIXED_PAYMENT_TERMS = PAYMENT_TERMS.filter((term): term is FixedPaymentTerm => term !== 'custom');
export const MAX_TAX_RATE = 100;
export const MAX_INVOICE_NOTE_LENGTH = 1000;

export const PAYMENT_TERM_DAYS: Readonly<Record<FixedPaymentTerm, number>> = {
  dueOnReceipt: 0,
  net7: 7,
  net14: 14,
  net30: 30,
  net60: 60,
};

export const DISCOUNT_KINDS = ['percent', 'amount'] as const;
export type DiscountKind = (typeof DISCOUNT_KINDS)[number];

export const INVOICE_PAYMENT_OPTIONS = ['card', 'bankTransfer', 'directDebit'] as const;
export type InvoicePaymentOption = (typeof INVOICE_PAYMENT_OPTIONS)[number];

export interface InvoiceLine {
  readonly description: string;
  readonly quantity: number;
  readonly unitPrice: number;
  readonly taxRate: number;
}

export interface InvoiceDiscount {
  readonly kind: DiscountKind;
  readonly value: number;
}

export interface InvoiceTotals {
  readonly subtotal: number;
  readonly discount: number;
  readonly tax: number;
  readonly total: number;
}

export interface InvoiceContent {
  readonly number: string;
  readonly customerId: string | null;
  readonly customerName: string;
  readonly customerEmail: string;
  readonly billTo: BillingDetails | null;
  readonly issuedOn: string;
  readonly paymentTerm: PaymentTerm;
  readonly dueOn: string;
  readonly reference: string;
  readonly lines: readonly InvoiceLine[];
  readonly discount: InvoiceDiscount;
  readonly paymentOptions: readonly InvoicePaymentOption[];
  readonly remindersEnabled: boolean;
  readonly notes: string;
  readonly footer: string;
  readonly memo: string;
}

export interface InvoiceDocument extends Invoice, InvoiceContent {
  readonly paidOn: string | null;
  readonly lastReminderOn: string | null;
}

export interface CreateInvoiceRequest extends InvoiceContent {
  readonly status: NewInvoiceStatus;
}

export interface InvoiceDefaults {
  readonly numberPrefix: string;
  readonly paymentTerm: FixedPaymentTerm;
  readonly taxRate: number;
  readonly paymentOptions: readonly InvoicePaymentOption[];
  readonly remindersEnabled: boolean;
  readonly notes: string;
  readonly footer: string;
}

export const AGING_BUCKETS = ['notDue', 'late1To30', 'late31To60', 'lateOver60'] as const;
export type AgingBucket = (typeof AGING_BUCKETS)[number];

export interface AgingBucketTotal {
  readonly bucket: AgingBucket;
  readonly amount: number;
  readonly count: number;
}
