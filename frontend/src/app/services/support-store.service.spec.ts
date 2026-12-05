import { TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { ServiceStatus, SupportTicket } from '../models/support';
import { SupportApiService } from './support-api.service';
import { SupportStoreService } from './support-store.service';

function aTicket(overrides: Partial<SupportTicket> = {}): SupportTicket {
  return {
    id: 'tkt-1',
    number: '4821',
    subject: 'Card payout missing from November revenue',
    category: 'billing',
    status: 'open',
    updatedOn: '2026-12-03',
    assignee: 'Priya Nair',
    ...overrides,
  };
}

function aService(overrides: Partial<ServiceStatus> = {}): ServiceStatus {
  return { id: 'webApp', state: 'operational', uptime: 0.9998, ...overrides };
}

class FakeSupportApi {
  tickets: () => Observable<readonly SupportTicket[]> = () => of([aTicket()]);
  services: () => Observable<readonly ServiceStatus[]> = () => of([aService()]);

  getTickets(): Observable<readonly SupportTicket[]> {
    return this.tickets();
  }

  getServiceStatus(): Observable<readonly ServiceStatus[]> {
    return this.services();
  }
}

describe('SupportStoreService', () => {
  let supportApi: FakeSupportApi;
  let store: SupportStoreService;

  beforeEach(() => {
    supportApi = new FakeSupportApi();
    TestBed.configureTestingModule({ providers: [{ provide: SupportApiService, useValue: supportApi }] });
    store = TestBed.inject(SupportStoreService);
  });

  it('load_ApiAnswers_ExposesTicketsAndServices', async () => {
    await store.load();

    expect(store.status()).toBe('loaded');
    expect(store.tickets()).toEqual([aTicket()]);
    expect(store.services()).toEqual([aService()]);
  });

  it('load_ApiFails_MarksTheStatusFailed', async () => {
    supportApi.services = () => throwError(() => new Error('offline'));

    await store.load();

    expect(store.status()).toBe('failed');
  });

  it('openTicketCount_SomeResolved_CountsOpenAndWaitingRequests', async () => {
    supportApi.tickets = () =>
      of([aTicket(), aTicket({ id: 'tkt-2', status: 'waitingOnYou' }), aTicket({ id: 'tkt-3', status: 'resolved' })]);

    await store.load();

    expect(store.openTicketCount()).toBe(2);
  });

  it('disruptedServiceCount_DegradedAndOutage_CountsBoth', async () => {
    supportApi.services = () =>
      of([aService(), aService({ id: 'paymentSync', state: 'degraded' }), aService({ id: 'api', state: 'outage' })]);

    await store.load();

    expect(store.disruptedServiceCount()).toBe(2);
  });
});
