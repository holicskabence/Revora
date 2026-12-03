import { TestBed } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { PricingPlan } from '../models/pricing';
import { PricingApiService } from './pricing-api.service';
import { PricingStoreService } from './pricing-store.service';

function aPlan(overrides: Partial<PricingPlan> = {}): PricingPlan {
  return { id: 'growth', monthlyPrice: 149, featureKeys: [], subscriberCount: 10, mrr: 1490, ...overrides };
}

class FakePricingApi {
  getPlans(): Observable<readonly PricingPlan[]> {
    return of([aPlan()]);
  }
}

describe('PricingStoreService', () => {
  let store: PricingStoreService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [{ provide: PricingApiService, useClass: FakePricingApi }] });
    store = TestBed.inject(PricingStoreService);
  });

  it('planCards_Monthly_ShowsTheMonthlyPrice', async () => {
    await store.load();

    expect(store.planCards()[0].price).toEqual({ perMonth: 149, billedAmount: 149 });
  });

  it('setInterval_Yearly_RepricesEveryPlan', async () => {
    await store.load();

    store.setInterval('yearly');

    expect(store.planCards()[0].price).toEqual({ perMonth: 124, billedAmount: 1490 });
  });
});
