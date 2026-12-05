import { AGING_BUCKETS, AgingBucket, AgingBucketTotal, Invoice, InvoiceStatus } from '../models/invoice';
import { daysBetween } from './calendar';

const OPEN_STATUSES: ReadonlySet<InvoiceStatus> = new Set(['pending', 'overdue']);
const MAX_DAYS_LATE: Readonly<Record<AgingBucket, number>> = {
  notDue: 0,
  late1To30: 30,
  late31To60: 60,
  lateOver60: Number.POSITIVE_INFINITY,
};

export function ageReceivables(invoices: readonly Invoice[], today: string): readonly AgingBucketTotal[] {
  const openInvoices = invoices.filter(invoice => OPEN_STATUSES.has(invoice.status));
  return AGING_BUCKETS.map(bucket => {
    const inBucket = openInvoices.filter(invoice => bucketFor(daysBetween(invoice.dueOn, today)) === bucket);
    return {
      bucket,
      amount: inBucket.reduce((sum, invoice) => sum + invoice.amount, 0),
      count: inBucket.length,
    };
  });
}

function bucketFor(daysLate: number): AgingBucket {
  return AGING_BUCKETS.find(bucket => daysLate <= MAX_DAYS_LATE[bucket]) ?? 'lateOver60';
}
