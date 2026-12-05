import { SubscriptionPlan } from './plan';

export const SUBSCRIPTION_STATES = ['active', 'trialing', 'pastDue', 'canceled'] as const;
export type SubscriptionState = (typeof SUBSCRIPTION_STATES)[number];

export const SUBSCRIPTION_STATE_FILTERS = ['all', ...SUBSCRIPTION_STATES] as const;
export type SubscriptionStateFilter = (typeof SUBSCRIPTION_STATE_FILTERS)[number];

export const BILLING_INTERVALS = ['monthly', 'yearly'] as const;
export type BillingInterval = (typeof BILLING_INTERVALS)[number];

export const PAYMENT_METHOD_KINDS = ['card', 'bankDebit', 'invoice'] as const;
export type PaymentMethodKind = (typeof PAYMENT_METHOD_KINDS)[number];

export interface PaymentMethod {
  readonly kind: PaymentMethodKind;
  readonly last4: string | null;
}

export interface Subscription {
  readonly id: string;
  readonly customerName: string;
  readonly customerEmail: string;
  readonly plan: SubscriptionPlan;
  readonly interval: BillingInterval;
  readonly mrr: number;
  readonly state: SubscriptionState;
  readonly startedOn: string;
  readonly renewsOn: string | null;
  readonly paymentMethod: PaymentMethod;
}
