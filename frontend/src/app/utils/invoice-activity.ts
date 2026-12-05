import { InvoiceDocument } from '../models/invoice';
import { addDays } from './calendar';

export const INVOICE_ACTIVITY_KINDS = ['created', 'sent', 'overdue', 'reminded', 'paid'] as const;
export type InvoiceActivityKind = (typeof INVOICE_ACTIVITY_KINDS)[number];

export interface InvoiceActivity {
  readonly kind: InvoiceActivityKind;
  readonly on: string;
}

export function invoiceActivity(invoice: InvoiceDocument): readonly InvoiceActivity[] {
  const entries: InvoiceActivity[] = [{ kind: 'created', on: invoice.issuedOn }];
  if (invoice.status !== 'draft') {
    entries.push({ kind: 'sent', on: invoice.issuedOn });
  }
  if (invoice.status === 'overdue') {
    entries.push({ kind: 'overdue', on: addDays(invoice.dueOn, 1) });
  }
  if (invoice.lastReminderOn) {
    entries.push({ kind: 'reminded', on: invoice.lastReminderOn });
  }
  if (invoice.paidOn) {
    entries.push({ kind: 'paid', on: invoice.paidOn });
  }
  return entries.reverse();
}
