import { PlanChange } from '../models/pricing';

export const PLAN_CHANGES_MOCK: readonly PlanChange[] = [
  {
    id: 'chg-5',
    customerName: 'Hollow Pines Studio',
    fromPlan: 'growth',
    toPlan: 'starter',
    changedOn: '2026-11-29',
    mrrChange: -150,
  },
  {
    id: 'chg-4',
    customerName: 'Aurora Biotech',
    fromPlan: 'scale',
    toPlan: 'enterprise',
    changedOn: '2026-11-28',
    mrrChange: 600,
  },
  {
    id: 'chg-3',
    customerName: 'Harbor & Finch',
    fromPlan: 'starter',
    toPlan: 'growth',
    changedOn: '2026-11-21',
    mrrChange: 400,
  },
  {
    id: 'chg-2',
    customerName: 'Greenline Energy',
    fromPlan: 'starter',
    toPlan: 'growth',
    changedOn: '2026-11-14',
    mrrChange: 200,
  },
  {
    id: 'chg-1',
    customerName: 'Nova Kine',
    fromPlan: 'starter',
    toPlan: 'growth',
    changedOn: '2026-11-12',
    mrrChange: 180,
  },
];
