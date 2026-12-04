import { Injectable, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { CreateInvoiceRequest, Invoice, InvoiceStatus, InvoiceStatusFilter } from '../models/invoice';
import { LoadStatus } from '../models/load-status';
import { countBy } from '../utils/count-by';
import { FilteredList } from '../utils/filtered-list';
import { ageReceivables } from '../utils/receivables-aging';
import { TODAY } from '../utils/today';
import { InvoiceApiService } from './invoice-api.service';

const PAGE_SIZE = 8;
const DUE_SOON_LIMIT = 5;
const EMPTY_STATUS_COUNTS: Readonly<Record<InvoiceStatus, number>> = { draft: 0, pending: 0, paid: 0, overdue: 0 };

@Injectable({ providedIn: 'root' })
export class InvoiceStoreService {
  private readonly invoiceApi = inject(InvoiceApiService);
  private readonly today = inject(TODAY);
  private readonly invoicesSignal = signal<readonly Invoice[]>([]);
  private readonly statusSignal = signal<LoadStatus>('idle');
  private readonly lastCreatedSignal = signal<Invoice | null>(null);
  private readonly list = new FilteredList<Invoice, InvoiceStatusFilter>(this.invoicesSignal, {
    allFilter: 'all',
    pageSize: PAGE_SIZE,
    matchesFilter: (invoice, status) => invoice.status === status,
    searchableText: invoice => [invoice.number, invoice.customerName, invoice.customerEmail],
  });

  readonly status = this.statusSignal.asReadonly();
  readonly lastCreated = this.lastCreatedSignal.asReadonly();
  readonly query = this.list.query;
  readonly statusFilter = this.list.filter;
  readonly hasFilters = this.list.hasFilters;
  readonly filtered = this.list.filtered;
  readonly pageWindow = this.list.pageWindow;
  readonly statusCounts = computed(() => countBy(this.invoicesSignal(), invoice => invoice.status, EMPTY_STATUS_COUNTS));
  readonly aging = computed(() => ageReceivables(this.invoicesSignal(), this.today));
  readonly dueSoon = computed(() =>
    this.invoicesSignal()
      .filter(invoice => invoice.status === 'pending')
      .sort((first, second) => first.dueOn.localeCompare(second.dueOn))
      .slice(0, DUE_SOON_LIMIT),
  );

  async load(): Promise<void> {
    this.statusSignal.set('loading');
    try {
      this.invoicesSignal.set(await firstValueFrom(this.invoiceApi.getAll()));
      this.statusSignal.set('loaded');
    } catch {
      this.statusSignal.set('failed');
    }
  }

  async create(request: CreateInvoiceRequest): Promise<Invoice> {
    const invoice = await firstValueFrom(this.invoiceApi.create(request));
    this.invoicesSignal.update(invoices => [invoice, ...invoices]);
    this.lastCreatedSignal.set(invoice);
    return invoice;
  }

  dismissLastCreated(): void {
    this.lastCreatedSignal.set(null);
  }

  setQuery(query: string): void {
    this.list.setQuery(query);
  }

  setStatusFilter(statusFilter: InvoiceStatusFilter): void {
    this.list.setFilter(statusFilter);
  }

  setPage(page: number): void {
    this.list.setPage(page);
  }

  clearFilters(): void {
    this.list.clear();
  }
}
