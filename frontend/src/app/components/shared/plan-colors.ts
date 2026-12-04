import { PlanName } from '../../models/plan';

export const PLAN_COLORS: Readonly<Record<PlanName, string>> = {
  starter: 'var(--clr-chart-1)',
  growth: 'var(--clr-chart-2)',
  scale: 'var(--clr-chart-3)',
  enterprise: 'var(--clr-chart-4)',
  addOns: 'var(--clr-chart-5)',
};
