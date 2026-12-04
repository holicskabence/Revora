import { PlanName } from './plan';

export const DASHBOARD_RANGES = ['7d', '30d', '12w', '12m'] as const;
export type DashboardRange = (typeof DASHBOARD_RANGES)[number];

export const RENEWAL_OUTLOOKS = ['likely', 'atRisk'] as const;
export type RenewalOutlook = (typeof RENEWAL_OUTLOOKS)[number];

export const PAYMENT_STATUSES = ['succeeded', 'failed', 'refunded'] as const;
export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];

export const GOAL_UNITS = ['currency', 'count'] as const;
export type GoalUnit = (typeof GOAL_UNITS)[number];

export interface MrrMovementTotals {
  readonly newMrr: number;
  readonly expansionMrr: number;
  readonly churnedMrr: number;
}

export interface MrrMovementPoint extends MrrMovementTotals {
  readonly periodStart: string;
}

export interface MrrMovement {
  readonly range: DashboardRange;
  readonly points: readonly MrrMovementPoint[];
  readonly previousTotals: MrrMovementTotals;
}

export interface RevenueTarget {
  readonly achieved: number;
  readonly target: number;
  readonly periodStart: string;
  readonly periodEnd: string;
}

export interface OutstandingInvoices {
  readonly amount: number;
  readonly invoiceCount: number;
  readonly overdueAmount: number;
  readonly overdueCount: number;
  readonly overdueCustomers: readonly string[];
}

export interface PlanRevenue {
  readonly plan: PlanName;
  readonly mrr: number;
}

export interface CollectionSummary {
  readonly collected: number;
  readonly billed: number;
  readonly changeRatio: number;
}

export interface RevenueGoal {
  readonly id: string;
  readonly labelKey: string;
  readonly current: number;
  readonly target: number;
  readonly unit: GoalUnit;
  readonly dueDate: string;
}

export interface Renewal {
  readonly id: string;
  readonly customerName: string;
  readonly renewalDate: string;
  readonly mrr: number;
  readonly outlook: RenewalOutlook;
}

export interface Payment {
  readonly id: string;
  readonly customerName: string;
  readonly paidAt: string;
  readonly amount: number;
  readonly status: PaymentStatus;
}

export interface PayoutAccount {
  readonly holder: string;
  readonly last4: string;
  readonly currency: string;
  readonly nextPayoutOn: string;
  readonly reserveLast4: string;
}

export interface DashboardOverview {
  readonly currentMrr: number;
  readonly mrrChangeRatio: number;
  readonly revenueTarget: RevenueTarget;
  readonly outstanding: OutstandingInvoices;
  readonly planRevenue: readonly PlanRevenue[];
  readonly collection: CollectionSummary;
  readonly goals: readonly RevenueGoal[];
  readonly renewals: readonly Renewal[];
  readonly payments: readonly Payment[];
  readonly payoutAccount: PayoutAccount;
}
