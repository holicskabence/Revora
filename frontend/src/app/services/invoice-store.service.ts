import { Injectable, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { CreateInvoiceRequest, Invoice, InvoiceStatus, InvoiceStatusFilter } from '../models/invoice';
import { LoadStatus } from '../models/load-status';
import { paginate } from '../utils/pagination';
import { InvoiceApiService } from './invoice-api.service';

const PAGE_SIZE = 8;
const EMPTY_STATUS_COUNTS: Readonly<Record<InvoiceStatus, number>> = { draft: 0, pending: 0, paid: 0, overdue: 0 };

@Injectable({ providedIn: 'root' })
export class InvoiceStoreService {
  private readonly invoiceApi = inject(InvoiceApiService);
  private readonly invoicesSignal = signal<readonly Invoice[]>([]);
  private readonly statusSignal = signal<LoadStatus>('idle');
  private readonly querySignal = signal('');
  private readonly statusFilterSignal = signal<InvoiceStatusFilter>('all');
  private readonly pageSignal = signal(1);
  private readonly lastCreatedSignal = signal<Invoice | null>(null);

  readonly status = this.statusSignal.asReadonly();
  readonly lastCreated = this.lastCreatedSignal.asReadonly();
  readonly query = this.querySignal.asReadonly();
  readonly statusFilter = this.statusFilterSignal.asReadonly();
  readonly hasFilters = computed(() => this.querySignal().trim() !== '' || this.statusFilterSignal() !== 'all');
  readonly statusCounts = computed(() => this.countByStatus(this.invoicesSignal()));
  readonly filtered = computed(() => {
    const query = this.querySignal().trim().toLocaleLowerCase();
    const statusFilter = this.statusFilterSignal();
    return this.invoicesSignal().filter(
      invoice => (statusFilter === 'all' || invoice.status === statusFilter) && this.matchesQuery(invoice, query),
    );
  });
  readonly pageWindow = computed(() => paginate(this.filtered(), this.pageSignal(), PAGE_SIZE));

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
    this.querySignal.set(query);
    this.pageSignal.set(1);
  }

  setStatusFilter(statusFilter: InvoiceStatusFilter): void {
    this.statusFilterSignal.set(statusFilter);
    this.pageSignal.set(1);
  }

  setPage(page: number): void {
    this.pageSignal.set(page);
  }

  clearFilters(): void {
    this.setQuery('');
    this.setStatusFilter('all');
  }

  private matchesQuery(invoice: Invoice, query: string): boolean {
    return (
      query === '' ||
      invoice.number.toLocaleLowerCase().includes(query) ||
      invoice.customerName.toLocaleLowerCase().includes(query) ||
      invoice.customerEmail.toLocaleLowerCase().includes(query)
    );
  }

  private countByStatus(invoices: readonly Invoice[]): Readonly<Record<InvoiceStatus, number>> {
    return invoices.reduce((counts, invoice) => ({ ...counts, [invoice.status]: counts[invoice.status] + 1 }), EMPTY_STATUS_COUNTS);
  }
}
