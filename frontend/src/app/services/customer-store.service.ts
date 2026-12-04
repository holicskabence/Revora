import { Injectable, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { CreateCustomerRequest, Customer, CustomerHealth, CustomerHealthFilter } from '../models/customer';
import { LoadStatus } from '../models/load-status';
import { countBy } from '../utils/count-by';
import { FilteredList } from '../utils/filtered-list';
import { CustomerApiService } from './customer-api.service';

const PAGE_SIZE = 8;
const EMPTY_HEALTH_COUNTS: Readonly<Record<CustomerHealth, number>> = { healthy: 0, atRisk: 0, churned: 0 };

@Injectable({ providedIn: 'root' })
export class CustomerStoreService {
  private readonly customerApi = inject(CustomerApiService);
  private readonly customersSignal = signal<readonly Customer[]>([]);
  private readonly statusSignal = signal<LoadStatus>('idle');
  private readonly lastCreatedSignal = signal<Customer | null>(null);
  private readonly list = new FilteredList<Customer, CustomerHealthFilter>(this.customersSignal, {
    allFilter: 'all',
    pageSize: PAGE_SIZE,
    matchesFilter: (customer, health) => customer.health === health,
    searchableText: customer => [customer.name, customer.email],
  });

  readonly status = this.statusSignal.asReadonly();
  readonly lastCreated = this.lastCreatedSignal.asReadonly();
  readonly query = this.list.query;
  readonly healthFilter = this.list.filter;
  readonly hasFilters = this.list.hasFilters;
  readonly pageWindow = this.list.pageWindow;
  readonly takenEmails = computed(() => new Set(this.customersSignal().map(customer => customer.email.toLowerCase())));
  readonly byName = computed(() => [...this.customersSignal()].sort((first, second) => first.name.localeCompare(second.name)));
  readonly healthCounts = computed(() => countBy(this.customersSignal(), customer => customer.health, EMPTY_HEALTH_COUNTS));
  readonly atRisk = computed(() =>
    this.customersSignal()
      .filter(customer => customer.health === 'atRisk')
      .sort((first, second) => second.mrr - first.mrr),
  );
  readonly atRiskMrr = computed(() => this.atRisk().reduce((sum, customer) => sum + customer.mrr, 0));

  async load(): Promise<void> {
    this.statusSignal.set('loading');
    try {
      this.customersSignal.set(await firstValueFrom(this.customerApi.getAll()));
      this.statusSignal.set('loaded');
    } catch {
      this.statusSignal.set('failed');
    }
  }

  async create(request: CreateCustomerRequest): Promise<Customer> {
    const customer = await firstValueFrom(this.customerApi.create(request));
    this.customersSignal.update(customers => [customer, ...customers]);
    this.lastCreatedSignal.set(customer);
    return customer;
  }

  dismissLastCreated(): void {
    this.lastCreatedSignal.set(null);
  }

  setQuery(query: string): void {
    this.list.setQuery(query);
  }

  setHealthFilter(healthFilter: CustomerHealthFilter): void {
    this.list.setFilter(healthFilter);
  }

  setPage(page: number): void {
    this.list.setPage(page);
  }

  clearFilters(): void {
    this.list.clear();
  }
}
