import { TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { CreateInvoiceRequest, Invoice, InvoiceDocument } from '../models/invoice';
import { TODAY } from '../utils/today';
import { InvoiceApiService } from './invoice-api.service';
import { InvoiceStoreService } from './invoice-store.service';

function anInvoice(overrides: Partial<Invoice> = {}): Invoice {
  return {
    id: 'inv-1',
    number: 'INV-2026-0001',
    customerName: 'Northwind Labs',
    customerEmail: 'billing@northwindlabs.dev',
    amount: 1000,
    issuedOn: '2026-12-01',
    dueOn: '2026-12-15',
    status: 'pending',
    ...overrides,
  };
}

function aCreateRequest(overrides: Partial<CreateInvoiceRequest> = {}): CreateInvoiceRequest {
  return {
    number: 'INV-2026-0999',
    customerId: null,
    customerName: 'Orbit Freight',
    customerEmail: 'ap@orbitfreight.co',
    billTo: null,
    issuedOn: '2026-12-03',
    paymentTerm: 'net14',
    dueOn: '2026-12-17',
    reference: '',
    lines: [{ description: 'Growth plan, monthly', quantity: 1, unitPrice: 500, taxRate: 0 }],
    discount: { kind: 'percent', value: 0 },
    paymentOptions: ['card'],
    remindersEnabled: true,
    notes: '',
    footer: '',
    memo: '',
    status: 'draft',
    ...overrides,
  };
}

function aDocument(invoice: Invoice, overrides: Partial<InvoiceDocument> = {}): InvoiceDocument {
  return { ...aCreateRequest(), ...invoice, paidOn: null, lastReminderOn: null, ...overrides };
}

function manyInvoices(count: number): Invoice[] {
  return Array.from({ length: count }, (_, index) => anInvoice({ id: `inv-${index}`, number: `INV-2026-${index}` }));
}

class FakeInvoiceApi {
  invoices: () => Observable<readonly Invoice[]> = () => of([]);

  getAll(): Observable<readonly Invoice[]> {
    return this.invoices();
  }

  getById(id: string): Observable<InvoiceDocument | null> {
    return of(aDocument(anInvoice({ id })));
  }

  create(request: CreateInvoiceRequest): Observable<InvoiceDocument> {
    return of({ ...request, id: 'inv-new', amount: 500, paidOn: null, lastReminderOn: null });
  }

  markPaid(id: string, paidOn: string): Observable<InvoiceDocument> {
    return of(aDocument(anInvoice({ id, status: 'paid' }), { paidOn }));
  }
}

describe('InvoiceStoreService', () => {
  let api: FakeInvoiceApi;
  let store: InvoiceStoreService;

  beforeEach(() => {
    api = new FakeInvoiceApi();
    TestBed.configureTestingModule({
      providers: [
        { provide: InvoiceApiService, useValue: api },
        { provide: TODAY, useValue: '2026-12-04' },
      ],
    });
    store = TestBed.inject(InvoiceStoreService);
  });

  it('load_ApiFails_MarksStatusFailed', async () => {
    api.invoices = () => throwError(() => new Error('offline'));

    await store.load();

    expect(store.status()).toBe('failed');
  });

  it('setQuery_MatchesCustomerName_KeepsOnlyMatchingInvoices', async () => {
    api.invoices = () => of([anInvoice({ id: 'a', customerName: 'Luna Media' }), anInvoice({ id: 'b', customerName: 'Apex Digital' })]);
    await store.load();

    store.setQuery('  luna ');

    expect(store.filtered().map(invoice => invoice.id)).toEqual(['a']);
  });

  it('setStatusFilter_Overdue_KeepsOnlyOverdueInvoices', async () => {
    api.invoices = () => of([anInvoice({ id: 'a', status: 'overdue' }), anInvoice({ id: 'b', status: 'paid' })]);
    await store.load();

    store.setStatusFilter('overdue');

    expect(store.filtered().map(invoice => invoice.id)).toEqual(['a']);
  });

  it('setStatusFilter_OnLaterPage_GoesBackToFirstPage', async () => {
    api.invoices = () => of(manyInvoices(20));
    await store.load();
    store.setPage(3);

    store.setStatusFilter('pending');

    expect(store.pageWindow().page).toBe(1);
  });

  it('pageWindow_TwentyInvoices_ShowsEightPerPage', async () => {
    api.invoices = () => of(manyInvoices(20));
    await store.load();

    store.setPage(3);

    expect(store.pageWindow().items.length).toBe(4);
    expect(store.pageWindow().pageCount).toBe(3);
  });

  it('statusCounts_MixedStatuses_CountsEachStatus', async () => {
    api.invoices = () => of([anInvoice({ status: 'paid' }), anInvoice({ status: 'paid' }), anInvoice({ status: 'overdue' })]);

    await store.load();

    expect(store.statusCounts()).toEqual({ draft: 0, pending: 0, paid: 2, overdue: 1 });
  });

  it('aging_OpenInvoices_SumsAmountsPerBucket', async () => {
    api.invoices = () =>
      of([
        anInvoice({ amount: 400, dueOn: '2026-12-10', status: 'pending' }),
        anInvoice({ amount: 600, dueOn: '2026-11-20', status: 'overdue' }),
        anInvoice({ amount: 900, dueOn: '2026-11-20', status: 'paid' }),
      ]);

    await store.load();

    expect(store.aging().map(total => total.amount)).toEqual([400, 600, 0, 0]);
  });

  it('dueSoon_PendingInvoices_SortsByDueDateAndKeepsFive', async () => {
    const dueDates = ['2026-12-20', '2026-12-08', '2026-12-30', '2026-12-12', '2026-12-09', '2026-12-25'];
    api.invoices = () =>
      of([
        ...dueDates.map((dueOn, index) => anInvoice({ id: `inv-${index}`, dueOn })),
        anInvoice({ id: 'paid', status: 'paid', dueOn: '2026-12-05' }),
      ]);

    await store.load();

    expect(store.dueSoon().map(invoice => invoice.dueOn)).toEqual(['2026-12-08', '2026-12-09', '2026-12-12', '2026-12-20', '2026-12-25']);
  });

  it('create_ValidRequest_AddsInvoiceToTheTop', async () => {
    api.invoices = () => of([anInvoice()]);
    await store.load();

    await store.create(aCreateRequest());

    expect(store.filtered()[0].id).toBe('inv-new');
    expect(store.filtered().length).toBe(2);
    expect(store.lastCreated()?.number).toBe('INV-2026-0999');
  });

  it('nextNumber_LoadedInvoices_ContinuesTheSequence', async () => {
    api.invoices = () => of([anInvoice({ number: 'INV-2026-0148' }), anInvoice({ number: 'INV-2026-0012' })]);
    await store.load();

    const number = store.nextNumber('INV-2026-');

    expect(number).toBe('INV-2026-0149');
  });

  it('create_ValidRequest_OpensTheNewInvoiceAsDetail', async () => {
    await store.create(aCreateRequest());

    expect(store.detail()?.id).toBe('inv-new');
    expect(store.detailStatus()).toBe('loaded');
  });

  it('markPaid_OpenInvoice_UpdatesListAndDetail', async () => {
    api.invoices = () => of([anInvoice({ id: 'inv-7', status: 'pending' })]);
    await store.load();
    await store.loadDetail('inv-7');

    await store.markPaid('inv-7');

    expect(store.filtered()[0].status).toBe('paid');
    expect(store.detail()?.paidOn).toBe('2026-12-04');
  });

  it('clearFilters_WithQueryAndStatus_ResetsBoth', () => {
    store.setQuery('apex');
    store.setStatusFilter('paid');

    store.clearFilters();

    expect(store.hasFilters()).toBe(false);
  });
});
