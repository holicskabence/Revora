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
  readonly regularPerMonth: number;
  readonly yearlySaving: number;
}

export const FEATURE_VALUE_KINDS = ['included', 'excluded', 'limit', 'unlimited', 'label'] as const;
export type FeatureValueKind = (typeof FEATURE_VALUE_KINDS)[number];

export interface PlanFeatureValue {
  readonly kind: FeatureValueKind;
  readonly limit?: number;
  readonly labelKey?: string;
}

export interface PlanComparisonRow {
  readonly labelKey: string;
  readonly values: Readonly<Record<SubscriptionPlan, PlanFeatureValue>>;
}

export interface PlanComparisonGroup {
  readonly labelKey: string;
  readonly rows: readonly PlanComparisonRow[];
}

export const ADD_ON_UNITS = ['seat', 'workspace'] as const;
export type AddOnUnit = (typeof ADD_ON_UNITS)[number];

export interface AddOn {
  readonly id: string;
  readonly nameKey: string;
  readonly descriptionKey: string;
  readonly monthlyPrice: number;
  readonly unit: AddOnUnit;
  readonly quantity: number;
  readonly mrr: number;
}

export interface PlanChange {
  readonly id: string;
  readonly customerName: string;
  readonly fromPlan: SubscriptionPlan;
  readonly toPlan: SubscriptionPlan;
  readonly changedOn: string;
  readonly mrrChange: number;
}
