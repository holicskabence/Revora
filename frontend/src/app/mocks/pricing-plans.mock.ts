import { PricingPlan } from '../models/pricing';

export const PRICING_PLANS_MOCK: readonly PricingPlan[] = [
  {
    id: 'starter',
    monthlyPrice: 49,
    featureKeys: ['pricing.features.seats3', 'pricing.features.invoicing', 'pricing.features.emailSupport'],
    subscriberCount: 290,
    mrr: 14200,
  },
  {
    id: 'growth',
    monthlyPrice: 149,
    featureKeys: ['pricing.features.seats10', 'pricing.features.invoicing', 'pricing.features.dunning', 'pricing.features.revenueReports'],
    subscriberCount: 261,
    mrr: 38900,
  },
  {
    id: 'scale',
    monthlyPrice: 399,
    featureKeys: [
      'pricing.features.seats25',
      'pricing.features.everythingGrowth',
      'pricing.features.forecasting',
      'pricing.features.prioritySupport',
    ],
    subscriberCount: 104,
    mrr: 41350,
  },
  {
    id: 'enterprise',
    monthlyPrice: 1200,
    featureKeys: [
      'pricing.features.unlimitedSeats',
      'pricing.features.everythingScale',
      'pricing.features.sso',
      'pricing.features.accountManager',
    ],
    subscriberCount: 23,
    mrr: 27600,
  },
];
