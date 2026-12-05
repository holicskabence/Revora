import { AgingBucket, AgingBucketTotal, Invoice } from '../models/invoice';
import { ageReceivables } from './receivables-aging';

const TODAY = '2026-12-04';

function anInvoice(overrides: Partial<Invoice> = {}): Invoice {
  return {
    id: 'inv-1',
    number: 'INV-2026-0001',
    customerName: 'Northwind Labs',
    customerEmail: 'billing@northwindlabs.dev',
    amount: 1000,
    issuedOn: '2026-11-20',
    dueOn: '2026-12-10',
    status: 'pending',
    ...overrides,
  };
}

function totalFor(invoices: readonly Invoice[], bucket: AgingBucket): AgingBucketTotal | undefined {
  return ageReceivables(invoices, TODAY).find(total => total.bucket === bucket);
}

describe('ageReceivables', () => {
  it('ageReceivables_DueToday_CountsAsNotDue', () => {
    const invoices = [anInvoice({ dueOn: TODAY })];

    const total = totalFor(invoices, 'notDue');

    expect(total).toEqual({ bucket: 'notDue', amount: 1000, count: 1 });
  });

  it('ageReceivables_ThirtyDaysLate_CountsInFirstLateBucket', () => {
    const invoices = [anInvoice({ dueOn: '2026-11-04', status: 'overdue' })];

    const total = totalFor(invoices, 'late1To30');

    expect(total).toEqual({ bucket: 'late1To30', amount: 1000, count: 1 });
  });

  it('ageReceivables_SixtyOneDaysLate_CountsAsOverSixty', () => {
    const invoices = [anInvoice({ dueOn: '2026-10-04', status: 'overdue', amount: 540 })];

    const total = totalFor(invoices, 'lateOver60');

    expect(total).toEqual({ bucket: 'lateOver60', amount: 540, count: 1 });
  });

  it('ageReceivables_PaidAndDraftInvoices_AreLeftOut', () => {
    const invoices = [anInvoice({ status: 'paid' }), anInvoice({ status: 'draft' })];

    const totals = ageReceivables(invoices, TODAY);

    expect(totals.every(total => total.count === 0)).toBe(true);
  });

  it('ageReceivables_AnyInvoices_ReturnsEveryBucketInOrder', () => {
    const totals = ageReceivables([], TODAY);

    expect(totals.map(total => total.bucket)).toEqual(['notDue', 'late1To30', 'late31To60', 'lateOver60']);
  });
});
