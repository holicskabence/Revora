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

export interface CreateInvoiceRequest {
  readonly customerName: string;
  readonly customerEmail: string;
  readonly amount: number;
  readonly issuedOn: string;
  readonly dueOn: string;
  readonly status: NewInvoiceStatus;
}

export const AGING_BUCKETS = ['notDue', 'late1To30', 'late31To60', 'lateOver60'] as const;
export type AgingBucket = (typeof AGING_BUCKETS)[number];

export interface AgingBucketTotal {
  readonly bucket: AgingBucket;
  readonly amount: number;
  readonly count: number;
}
