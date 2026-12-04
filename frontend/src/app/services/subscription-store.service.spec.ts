import { TestBed } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { Subscription } from '../models/subscription';
import { TODAY } from '../utils/today';
import { SubscriptionApiService } from './subscription-api.service';
import { SubscriptionStoreService } from './subscription-store.service';

function aSubscription(overrides: Partial<Subscription> = {}): Subscription {
  return {
    id: 'sub-1',
    customerName: 'Northwind Labs',
    customerEmail: 'billing@northwindlabs.dev',
    plan: 'growth',
    interval: 'monthly',
    mrr: 2400,
    state: 'active',
    startedOn: '2024-12-08',
    renewsOn: '2026-12-08',
    paymentMethod: { kind: 'card', last4: '1184' },
    ...overrides,
  };
}

class FakeSubscriptionApi {
  subscriptions: () => Observable<readonly Subscription[]> = () => of([]);

  getAll(): Observable<readonly Subscription[]> {
    return this.subscriptions();
  }
}

describe('SubscriptionStoreService', () => {
  let api: FakeSubscriptionApi;
  let store: SubscriptionStoreService;

  beforeEach(() => {
    api = new FakeSubscriptionApi();
    TestBed.configureTestingModule({
      providers: [
        { provide: SubscriptionApiService, useValue: api },
        { provide: TODAY, useValue: '2026-12-04' },
      ],
    });
    store = TestBed.inject(SubscriptionStoreService);
  });

  it('setStateFilter_PastDue_KeepsOnlyPastDueSubscriptions', async () => {
    api.subscriptions = () => of([aSubscription({ id: 'a', state: 'pastDue' }), aSubscription({ id: 'b' })]);
    await store.load();

    store.setStateFilter('pastDue');

    expect(store.pageWindow().items.map(subscription => subscription.id)).toEqual(['a']);
  });

  it('pastDueMrr_MixedStates_SumsOnlyPastDue', async () => {
    api.subscriptions = () =>
      of([aSubscription({ state: 'pastDue', mrr: 1000 }), aSubscription({ state: 'pastDue', mrr: 450 }), aSubscription({ mrr: 9000 })]);

    await store.load();

    expect(store.pastDueMrr()).toBe(1450);
  });

  it('stateCounts_MixedStates_CountsEachState', async () => {
    api.subscriptions = () => of([aSubscription({ state: 'trialing' }), aSubscription(), aSubscription({ state: 'canceled' })]);

    await store.load();

    expect(store.stateCounts()).toEqual({ active: 1, trialing: 1, pastDue: 0, canceled: 1 });
  });

  it('upcomingRenewals_MixedDates_KeepsNextThirtyDaysSoonestFirst', async () => {
    api.subscriptions = () =>
      of([
        aSubscription({ id: 'later', renewsOn: '2026-12-30' }),
        aSubscription({ id: 'past', renewsOn: '2026-12-01' }),
        aSubscription({ id: 'soon', renewsOn: '2026-12-06' }),
        aSubscription({ id: 'outside', renewsOn: '2027-01-05' }),
        aSubscription({ id: 'canceled', state: 'canceled', renewsOn: null }),
      ]);

    await store.load();

    expect(store.upcomingRenewals().map(subscription => subscription.id)).toEqual(['soon', 'later']);
  });

  it('mrrByPlan_PayingSubscriptions_SumsMrrPerPlan', async () => {
    api.subscriptions = () =>
      of([
        aSubscription({ plan: 'growth', mrr: 2400 }),
        aSubscription({ plan: 'growth', mrr: 1450, state: 'pastDue' }),
        aSubscription({ plan: 'scale', mrr: 320, state: 'trialing' }),
        aSubscription({ plan: 'starter', mrr: 650 }),
      ]);

    await store.load();

    expect(store.mrrByPlan()).toEqual([
      { plan: 'starter', mrr: 650 },
      { plan: 'growth', mrr: 3850 },
      { plan: 'scale', mrr: 0 },
      { plan: 'enterprise', mrr: 0 },
    ]);
  });
});
