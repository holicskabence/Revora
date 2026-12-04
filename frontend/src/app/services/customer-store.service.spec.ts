import { TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { CreateCustomerRequest, Customer } from '../models/customer';
import { CustomerApiService } from './customer-api.service';
import { CustomerStoreService } from './customer-store.service';

function aCustomer(overrides: Partial<Customer> = {}): Customer {
  return {
    id: 'cus-1',
    name: 'Northwind Labs',
    email: 'billing@northwindlabs.dev',
    plan: 'growth',
    seats: 8,
    mrr: 2400,
    previousMrr: 2400,
    lifetimeValue: 57600,
    customerSince: '2024-12-08',
    health: 'healthy',
    riskReason: null,
    billing: {
      contactName: 'Ravi Patel',
      phone: '+1 206 555 0139',
      street: '400 Pine St',
      city: 'Seattle',
      postalCode: '98101',
      country: 'United States',
      taxId: 'US 91-2265418',
    },
    notes: '',
    ...overrides,
  };
}

function aCreateRequest(overrides: Partial<CreateCustomerRequest> = {}): CreateCustomerRequest {
  const { name, email, billing, plan, seats, notes } = aCustomer({
    id: 'cus-new',
    name: 'Saltmarsh Coffee',
    email: 'hello@saltmarsh.coffee',
  });
  return { name, email, billing, plan, interval: 'monthly', seats, notes, ...overrides };
}

class FakeCustomerApi {
  customers: () => Observable<readonly Customer[]> = () => of([]);

  getAll(): Observable<readonly Customer[]> {
    return this.customers();
  }

  create(request: CreateCustomerRequest): Observable<Customer> {
    return of(aCustomer({ id: 'cus-new', name: request.name, email: request.email }));
  }
}

describe('CustomerStoreService', () => {
  let api: FakeCustomerApi;
  let store: CustomerStoreService;

  beforeEach(() => {
    api = new FakeCustomerApi();
    TestBed.configureTestingModule({ providers: [{ provide: CustomerApiService, useValue: api }] });
    store = TestBed.inject(CustomerStoreService);
  });

  it('load_ApiFails_MarksStatusFailed', async () => {
    api.customers = () => throwError(() => new Error('offline'));

    await store.load();

    expect(store.status()).toBe('failed');
  });

  it('setHealthFilter_AtRisk_KeepsOnlyAtRiskCustomers', async () => {
    api.customers = () => of([aCustomer({ id: 'a', health: 'atRisk' }), aCustomer({ id: 'b', health: 'healthy' })]);
    await store.load();

    store.setHealthFilter('atRisk');

    expect(store.pageWindow().items.map(customer => customer.id)).toEqual(['a']);
  });

  it('setQuery_MatchesEmail_KeepsMatchingCustomers', async () => {
    api.customers = () => of([aCustomer({ id: 'a', email: 'ops@cobaltridge.shop' }), aCustomer({ id: 'b' })]);
    await store.load();

    store.setQuery('cobalt');

    expect(store.pageWindow().items.map(customer => customer.id)).toEqual(['a']);
  });

  it('healthCounts_MixedHealth_CountsEachStatus', async () => {
    api.customers = () => of([aCustomer({ health: 'churned' }), aCustomer({ health: 'healthy' }), aCustomer({ health: 'healthy' })]);

    await store.load();

    expect(store.healthCounts()).toEqual({ healthy: 2, atRisk: 0, churned: 1 });
  });

  it('atRisk_MixedHealth_KeepsAtRiskSortedByMrr', async () => {
    api.customers = () =>
      of([
        aCustomer({ id: 'small', health: 'atRisk', mrr: 650 }),
        aCustomer({ id: 'healthy', health: 'healthy', mrr: 9000 }),
        aCustomer({ id: 'large', health: 'atRisk', mrr: 9200 }),
      ]);

    await store.load();

    expect(store.atRisk().map(customer => customer.id)).toEqual(['large', 'small']);
  });

  it('atRiskMrr_TwoAtRiskCustomers_SumsTheirMrr', async () => {
    api.customers = () =>
      of([aCustomer({ health: 'atRisk', mrr: 650 }), aCustomer({ health: 'atRisk', mrr: 1450 }), aCustomer({ mrr: 9000 })]);

    await store.load();

    expect(store.atRiskMrr()).toBe(2100);
  });

  it('create_ValidRequest_AddsCustomerToTheTopAndRemembersIt', async () => {
    api.customers = () => of([aCustomer()]);
    await store.load();

    await store.create(aCreateRequest());

    expect(store.pageWindow().items[0].id).toBe('cus-new');
    expect(store.lastCreated()?.name).toBe('Saltmarsh Coffee');
  });

  it('byName_UnsortedCustomers_SortsAlphabetically', async () => {
    api.customers = () => of([aCustomer({ id: 'b', name: 'Orbit Freight' }), aCustomer({ id: 'a', name: 'Apex Digital' })]);

    await store.load();

    expect(store.byName().map(customer => customer.id)).toEqual(['a', 'b']);
  });

  it('takenEmails_MixedCase_StoresLowercase', async () => {
    api.customers = () => of([aCustomer({ email: 'Billing@Northwind.dev' })]);

    await store.load();

    expect(store.takenEmails().has('billing@northwind.dev')).toBe(true);
  });
});
