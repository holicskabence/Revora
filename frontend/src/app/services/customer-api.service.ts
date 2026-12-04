import { Injectable, inject } from '@angular/core';
import { Observable, defer, switchMap } from 'rxjs';
import { CUSTOMERS_MOCK } from '../mocks/customers.mock';
import { mockResponse } from '../mocks/mock-response';
import { CreateCustomerRequest, Customer } from '../models/customer';
import { planPrice } from '../utils/plan-price';
import { TODAY } from '../utils/today';

@Injectable({ providedIn: 'root' })
export class CustomerApiService {
  private readonly today = inject(TODAY);
  private customers: readonly Customer[] = CUSTOMERS_MOCK;

  getAll(): Observable<readonly Customer[]> {
    return defer(() => mockResponse(this.customers));
  }

  create(request: CreateCustomerRequest): Observable<Customer> {
    return defer(async () => {
      const { PRICING_PLANS_MOCK } = await import('../mocks/pricing-plans.mock');
      const plan = PRICING_PLANS_MOCK.find(candidate => candidate.id === request.plan);
      if (!plan) {
        throw new Error(`Unknown plan ${request.plan}`);
      }
      const { interval, ...details } = request;
      const customer: Customer = {
        ...details,
        id: crypto.randomUUID(),
        mrr: planPrice(plan.monthlyPrice, interval).perMonth,
        previousMrr: 0,
        lifetimeValue: 0,
        customerSince: this.today,
        health: 'healthy',
        riskReason: null,
      };
      this.customers = [customer, ...this.customers];
      return customer;
    }).pipe(switchMap(customer => mockResponse(customer)));
  }
}
