import { TestBed } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { AddOn, PlanChange, PlanComparisonGroup, PricingPlan } from '../models/pricing';
import { PricingApiService } from './pricing-api.service';
import { PricingStoreService } from './pricing-store.service';

function aPlan(overrides: Partial<PricingPlan> = {}): PricingPlan {
  return { id: 'growth', monthlyPrice: 149, featureKeys: [], subscriberCount: 10, mrr: 1490, ...overrides };
}

function anAddOn(overrides: Partial<AddOn> = {}): AddOn {
  return {
    id: 'extra-seats',
    nameKey: 'pricing.addOns.extraSeats.name',
    descriptionKey: 'pricing.addOns.extraSeats.description',
    monthlyPrice: 12,
    unit: 'seat',
    quantity: 150,
    mrr: 1800,
    ...overrides,
  };
}

class FakePricingApi {
  getPlans(): Observable<readonly PricingPlan[]> {
    return of([aPlan()]);
  }

  getComparison(): Observable<readonly PlanComparisonGroup[]> {
    return of([]);
  }

  getAddOns(): Observable<readonly AddOn[]> {
    return of([anAddOn()]);
  }

  getPlanChanges(): Observable<readonly PlanChange[]> {
    return of([]);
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

  it('setInterval_Yearly_RepricesEveryAddOn', async () => {
    await store.load();

    store.setInterval('yearly');

    expect(store.addOnCards()[0].price).toEqual({ perMonth: 10, billedAmount: 120 });
  });
});
