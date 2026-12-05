import { PlanComparisonGroup, PlanFeatureValue } from '../models/pricing';

const INCLUDED: PlanFeatureValue = { kind: 'included' };
const EXCLUDED: PlanFeatureValue = { kind: 'excluded' };
const UNLIMITED: PlanFeatureValue = { kind: 'unlimited' };

function limit(value: number): PlanFeatureValue {
  return { kind: 'limit', limit: value };
}

function label(labelKey: string): PlanFeatureValue {
  return { kind: 'label', labelKey };
}

export const PLAN_COMPARISON_MOCK: readonly PlanComparisonGroup[] = [
  {
    labelKey: 'pricing.compare.group.usage',
    rows: [
      { labelKey: 'pricing.compare.row.seats', values: { starter: limit(3), growth: limit(10), scale: limit(25), enterprise: UNLIMITED } },
      {
        labelKey: 'pricing.compare.row.invoices',
        values: { starter: limit(100), growth: limit(1000), scale: UNLIMITED, enterprise: UNLIMITED },
      },
      {
        labelKey: 'pricing.compare.row.currencies',
        values: { starter: limit(1), growth: limit(3), scale: UNLIMITED, enterprise: UNLIMITED },
      },
    ],
  },
  {
    labelKey: 'pricing.compare.group.billing',
    rows: [
      { labelKey: 'pricing.compare.row.reminders', values: { starter: EXCLUDED, growth: INCLUDED, scale: INCLUDED, enterprise: INCLUDED } },
      { labelKey: 'pricing.compare.row.branding', values: { starter: EXCLUDED, growth: INCLUDED, scale: INCLUDED, enterprise: INCLUDED } },
      { labelKey: 'pricing.compare.row.retries', values: { starter: EXCLUDED, growth: EXCLUDED, scale: INCLUDED, enterprise: INCLUDED } },
    ],
  },
  {
    labelKey: 'pricing.compare.group.reporting',
    rows: [
      {
        labelKey: 'pricing.compare.row.revenueReports',
        values: { starter: EXCLUDED, growth: INCLUDED, scale: INCLUDED, enterprise: INCLUDED },
      },
      {
        labelKey: 'pricing.compare.row.forecasting',
        values: { starter: EXCLUDED, growth: EXCLUDED, scale: INCLUDED, enterprise: INCLUDED },
      },
      { labelKey: 'pricing.compare.row.api', values: { starter: EXCLUDED, growth: EXCLUDED, scale: INCLUDED, enterprise: INCLUDED } },
    ],
  },
  {
    labelKey: 'pricing.compare.group.security',
    rows: [
      { labelKey: 'pricing.compare.row.auditLog', values: { starter: EXCLUDED, growth: EXCLUDED, scale: INCLUDED, enterprise: INCLUDED } },
      { labelKey: 'pricing.compare.row.sso', values: { starter: EXCLUDED, growth: EXCLUDED, scale: EXCLUDED, enterprise: INCLUDED } },
    ],
  },
  {
    labelKey: 'pricing.compare.group.support',
    rows: [
      {
        labelKey: 'pricing.compare.row.support',
        values: {
          starter: label('pricing.compare.value.email'),
          growth: label('pricing.compare.value.email'),
          scale: label('pricing.compare.value.priority'),
          enterprise: label('pricing.compare.value.dedicated'),
        },
      },
      {
        labelKey: 'pricing.compare.row.uptime',
        values: {
          starter: EXCLUDED,
          growth: EXCLUDED,
          scale: label('pricing.compare.value.uptime999'),
          enterprise: label('pricing.compare.value.uptime9995'),
        },
      },
    ],
  },
];
