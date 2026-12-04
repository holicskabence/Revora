import { Injectable, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { LoadStatus } from '../models/load-status';
import { AddOn, PlanChange, PlanComparisonGroup, PricingPlan } from '../models/pricing';
import { BillingInterval } from '../models/subscription';
import { planPrice } from '../utils/plan-price';
import { PricingApiService } from './pricing-api.service';

@Injectable({ providedIn: 'root' })
export class PricingStoreService {
  private readonly pricingApi = inject(PricingApiService);
  private readonly plansSignal = signal<readonly PricingPlan[]>([]);
  private readonly comparisonSignal = signal<readonly PlanComparisonGroup[]>([]);
  private readonly addOnsSignal = signal<readonly AddOn[]>([]);
  private readonly planChangesSignal = signal<readonly PlanChange[]>([]);
  private readonly statusSignal = signal<LoadStatus>('idle');
  private readonly intervalSignal = signal<BillingInterval>('monthly');

  readonly status = this.statusSignal.asReadonly();
  readonly interval = this.intervalSignal.asReadonly();
  readonly plans = this.plansSignal.asReadonly();
  readonly addOns = this.addOnsSignal.asReadonly();
  readonly comparison = this.comparisonSignal.asReadonly();
  readonly planChanges = this.planChangesSignal.asReadonly();
  readonly planCards = computed(() =>
    this.plansSignal().map(plan => ({ ...plan, price: planPrice(plan.monthlyPrice, this.intervalSignal()) })),
  );
  readonly addOnCards = computed(() =>
    this.addOnsSignal().map(addOn => ({ ...addOn, price: planPrice(addOn.monthlyPrice, this.intervalSignal()) })),
  );

  async load(): Promise<void> {
    this.statusSignal.set('loading');
    try {
      const [plans, comparison, addOns, planChanges] = await Promise.all([
        firstValueFrom(this.pricingApi.getPlans()),
        firstValueFrom(this.pricingApi.getComparison()),
        firstValueFrom(this.pricingApi.getAddOns()),
        firstValueFrom(this.pricingApi.getPlanChanges()),
      ]);
      this.plansSignal.set(plans);
      this.comparisonSignal.set(comparison);
      this.addOnsSignal.set(addOns);
      this.planChangesSignal.set(planChanges);
      this.statusSignal.set('loaded');
    } catch {
      this.statusSignal.set('failed');
    }
  }

  setInterval(interval: BillingInterval): void {
    this.intervalSignal.set(interval);
  }
}
