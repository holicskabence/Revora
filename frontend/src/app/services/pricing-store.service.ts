import { Injectable, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { LoadStatus } from '../models/load-status';
import { AddOn, PlanChange, PlanComparisonGroup, PricingPlan } from '../models/pricing';
import { SubscriptionPlan } from '../models/plan';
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
  readonly planCards = computed(() => {
    const totalSubscribers = this.plansSignal().reduce((sum, plan) => sum + plan.subscriberCount, 0);
    return this.plansSignal().map(plan => ({
      ...plan,
      price: planPrice(plan.monthlyPrice, this.intervalSignal()),
      subscriberShare: totalSubscribers === 0 ? 0 : plan.subscriberCount / totalSubscribers,
    }));
  });
  readonly mostPopularPlan = computed(() => topPlanBy(this.plansSignal(), plan => plan.subscriberCount));
  readonly topRevenuePlan = computed(() => topPlanBy(this.plansSignal(), plan => plan.mrr));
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

function topPlanBy(plans: readonly PricingPlan[], value: (plan: PricingPlan) => number): SubscriptionPlan | null {
  const top = plans.reduce<PricingPlan | null>((best, plan) => (best === null || value(plan) > value(best) ? plan : best), null);
  return top?.id ?? null;
}
