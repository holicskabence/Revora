import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { mockResponse } from '../mocks/mock-response';
import { PRICING_PLANS_MOCK } from '../mocks/pricing-plans.mock';
import { PricingPlan } from '../models/pricing';

@Injectable({ providedIn: 'root' })
export class PricingApiService {
  getPlans(): Observable<readonly PricingPlan[]> {
    return mockResponse(PRICING_PLANS_MOCK);
  }
}
