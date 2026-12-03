import { SubscriptionPlan } from './plan';

export interface PricingPlan {
  readonly id: SubscriptionPlan;
  readonly monthlyPrice: number;
  readonly featureKeys: readonly string[];
  readonly subscriberCount: number;
  readonly mrr: number;
}

export interface PlanPrice {
  readonly perMonth: number;
  readonly billedAmount: number;
}
