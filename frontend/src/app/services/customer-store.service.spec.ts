import { TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { Customer } from '../models/customer';
import { CustomerApiService } from './customer-api.service';
import { CustomerStoreService } from './customer-store.service';

function aCustomer(overrides: Partial<Customer> = {}): Customer {
  return {
    id: 'cus-1',
    name: 'Northwind Labs',
    email: 'billing@northwindlabs.dev',
    plan: 'growth',
    mrr: 2400,
    lifetimeValue: 57600,
    customerSince: '2024-12-08',
    health: 'healthy',
    ...overrides,
  };
}

class FakeCustomerApi {
  customers: () => Observable<readonly Customer[]> = () => of([]);

  getAll(): Observable<readonly Customer[]> {
    return this.customers();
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
});
