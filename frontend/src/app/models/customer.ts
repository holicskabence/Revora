import { SubscriptionPlan } from './plan';

export const CUSTOMER_HEALTHS = ['healthy', 'atRisk', 'churned'] as const;
export type CustomerHealth = (typeof CUSTOMER_HEALTHS)[number];

export const CUSTOMER_HEALTH_FILTERS = ['all', ...CUSTOMER_HEALTHS] as const;
export type CustomerHealthFilter = (typeof CUSTOMER_HEALTH_FILTERS)[number];

export interface Customer {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly plan: SubscriptionPlan;
  readonly mrr: number;
  readonly lifetimeValue: number;
  readonly customerSince: string;
  readonly health: CustomerHealth;
}
