import { InvoiceDocument } from '../models/invoice';
import { invoiceActivity } from './invoice-activity';

function anInvoiceDocument(overrides: Partial<InvoiceDocument> = {}): InvoiceDocument {
  return {
    id: 'inv-1',
    number: 'INV-2026-0149',
    customerId: null,
    customerName: 'Orbit Freight',
    customerEmail: 'ap@orbitfreight.co',
    billTo: null,
    amount: 149,
    issuedOn: '2026-11-01',
    paymentTerm: 'net14',
    dueOn: '2026-11-15',
    reference: '',
    lines: [{ description: 'Growth plan, monthly', quantity: 1, unitPrice: 149, taxRate: 0 }],
    discount: { kind: 'percent', value: 0 },
    paymentOptions: ['card'],
    remindersEnabled: true,
    notes: '',
    footer: '',
    memo: '',
    status: 'pending',
    paidOn: null,
    lastReminderOn: null,
    ...overrides,
  };
}

describe('invoiceActivity', () => {
  it('invoiceActivity_Draft_OnlyShowsCreated', () => {
    const activity = invoiceActivity(anInvoiceDocument({ status: 'draft' }));

    expect(activity.map(entry => entry.kind)).toEqual(['created']);
  });

  it('invoiceActivity_OverdueWithReminder_ListsNewestFirst', () => {
    const activity = invoiceActivity(anInvoiceDocument({ status: 'overdue', lastReminderOn: '2026-11-20' }));

    expect(activity).toEqual([
      { kind: 'reminded', on: '2026-11-20' },
      { kind: 'overdue', on: '2026-11-16' },
      { kind: 'sent', on: '2026-11-01' },
      { kind: 'created', on: '2026-11-01' },
    ]);
  });

  it('invoiceActivity_Paid_EndsWithPayment', () => {
    const activity = invoiceActivity(anInvoiceDocument({ status: 'paid', paidOn: '2026-11-04' }));

    expect(activity[0]).toEqual({ kind: 'paid', on: '2026-11-04' });
  });
});
