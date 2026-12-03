export const PLAN_NAMES = ['starter', 'growth', 'scale', 'enterprise', 'addOns'] as const;
export type PlanName = (typeof PLAN_NAMES)[number];

export const SUBSCRIPTION_PLANS = ['starter', 'growth', 'scale', 'enterprise'] as const;
export type SubscriptionPlan = (typeof SUBSCRIPTION_PLANS)[number];
