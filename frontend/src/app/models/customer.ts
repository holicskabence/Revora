import { SubscriptionPlan } from './plan';
import { BillingInterval } from './subscription';

export const CUSTOMER_HEALTHS = ['healthy', 'atRisk', 'churned'] as const;
export type CustomerHealth = (typeof CUSTOMER_HEALTHS)[number];

export const RISK_REASONS = ['paymentFailed', 'invoiceOverdue', 'usageDown', 'seatsDown'] as const;
export type RiskReason = (typeof RISK_REASONS)[number];

export const CUSTOMER_HEALTH_FILTERS = ['all', ...CUSTOMER_HEALTHS] as const;
export type CustomerHealthFilter = (typeof CUSTOMER_HEALTH_FILTERS)[number];

export interface BillingDetails {
  readonly contactName: string;
  readonly phone: string;
  readonly street: string;
  readonly city: string;
  readonly postalCode: string;
  readonly country: string;
  readonly taxId: string;
}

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
  readonly billing: BillingDetails;
  readonly notes: string;
}

export interface CreateCustomerRequest {
  readonly name: string;
  readonly email: string;
  readonly billing: BillingDetails;
  readonly plan: SubscriptionPlan;
  readonly interval: BillingInterval;
  readonly seats: number;
  readonly notes: string;
}
