import { SubscriptionPlan } from './plan';

export const CUSTOMER_HEALTHS = ['healthy', 'atRisk', 'churned'] as const;
export type CustomerHealth = (typeof CUSTOMER_HEALTHS)[number];

export const RISK_REASONS = ['paymentFailed', 'invoiceOverdue', 'usageDown', 'seatsDown'] as const;
export type RiskReason = (typeof RISK_REASONS)[number];

export const CUSTOMER_HEALTH_FILTERS = ['all', ...CUSTOMER_HEALTHS] as const;
export type CustomerHealthFilter = (typeof CUSTOMER_HEALTH_FILTERS)[number];

export interface Customer {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly plan: SubscriptionPlan;
  readonly seats: number;
  readonly mrr: number;
  readonly previousMrr: number;
  readonly lifetimeValue: number;
  readonly customerSince: string;
  readonly health: CustomerHealth;
  readonly riskReason: RiskReason | null;
}
