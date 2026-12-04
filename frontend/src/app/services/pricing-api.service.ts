import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ADD_ONS_MOCK } from '../mocks/add-ons.mock';
import { mockResponse } from '../mocks/mock-response';
import { PLAN_CHANGES_MOCK } from '../mocks/plan-changes.mock';
import { PLAN_COMPARISON_MOCK } from '../mocks/plan-comparison.mock';
import { PRICING_PLANS_MOCK } from '../mocks/pricing-plans.mock';
import { AddOn, PlanChange, PlanComparisonGroup, PricingPlan } from '../models/pricing';

@Injectable({ providedIn: 'root' })
export class PricingApiService {
  getPlans(): Observable<readonly PricingPlan[]> {
    return mockResponse(PRICING_PLANS_MOCK);
  }

  getComparison(): Observable<readonly PlanComparisonGroup[]> {
    return mockResponse(PLAN_COMPARISON_MOCK);
  }

  getAddOns(): Observable<readonly AddOn[]> {
    return mockResponse(ADD_ONS_MOCK);
  }

  getPlanChanges(): Observable<readonly PlanChange[]> {
    return mockResponse(PLAN_CHANGES_MOCK);
  }
}
