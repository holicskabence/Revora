import { Injectable, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { LoadStatus } from '../models/load-status';
import { PricingPlan } from '../models/pricing';
import { BillingInterval } from '../models/subscription';
import { planPrice } from '../utils/plan-price';
import { PricingApiService } from './pricing-api.service';

@Injectable({ providedIn: 'root' })
export class PricingStoreService {
  private readonly pricingApi = inject(PricingApiService);
  private readonly plansSignal = signal<readonly PricingPlan[]>([]);
  private readonly statusSignal = signal<LoadStatus>('idle');
  private readonly intervalSignal = signal<BillingInterval>('monthly');

  readonly status = this.statusSignal.asReadonly();
  readonly interval = this.intervalSignal.asReadonly();
  readonly planCards = computed(() =>
    this.plansSignal().map(plan => ({ ...plan, price: planPrice(plan.monthlyPrice, this.intervalSignal()) })),
  );

  async load(): Promise<void> {
    this.statusSignal.set('loading');
    try {
      this.plansSignal.set(await firstValueFrom(this.pricingApi.getPlans()));
      this.statusSignal.set('loaded');
    } catch {
      this.statusSignal.set('failed');
    }
  }

  setInterval(interval: BillingInterval): void {
    this.intervalSignal.set(interval);
  }
}
