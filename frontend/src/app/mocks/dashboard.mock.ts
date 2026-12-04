import { DashboardOverview, DashboardRange, MrrMovement } from '../models/dashboard';
import { REVENUE_HISTORY_MOCK } from './revenue.mock';

export const DASHBOARD_OVERVIEW_MOCK: DashboardOverview = {
  currentMrr: 127450,
  mrrChangeRatio: 0.032,
  revenueTarget: { achieved: 11960, target: 16500, periodStart: '2026-10-01', periodEnd: '2026-12-31' },
  outstanding: {
    amount: 15630,
    invoiceCount: 10,
    overdueAmount: 4580,
    overdueCount: 5,
    overdueCustomers: ['Luna Media', 'Quartz & Co', 'Cobalt Ridge Outfitters', 'Hollow Pines Studio', 'Tidewater Learning'],
  },
  payoutAccount: { holder: 'Revora Inc.', last4: '4821', currency: 'USD', nextPayoutOn: '2026-12-05', reserveLast4: '1207' },
  planRevenue: [
    { plan: 'starter', mrr: 14200 },
    { plan: 'growth', mrr: 38900 },
    { plan: 'scale', mrr: 41350 },
    { plan: 'enterprise', mrr: 27600 },
    { plan: 'addOns', mrr: 5400 },
  ],
  collection: { collected: 118155, billed: 128430, changeRatio: 0.024 },
  goals: [
    { id: 'arr', labelKey: 'dashboard.goals.arr', current: 1529400, target: 2000000, unit: 'currency', dueDate: '2026-12-31' },
    { id: 'new-customers', labelKey: 'dashboard.goals.newCustomers', current: 38, target: 60, unit: 'count', dueDate: '2026-12-31' },
    { id: 'enterprise', labelKey: 'dashboard.goals.enterprise', current: 18, target: 25, unit: 'count', dueDate: '2027-06-30' },
  ],
  renewals: [
    { id: 'ren-1', customerName: 'Northwind Labs', renewalDate: '2026-12-08', mrr: 2400, outlook: 'likely' },
    { id: 'ren-2', customerName: 'Brightline Studio', renewalDate: '2026-12-12', mrr: 5800, outlook: 'likely' },
    { id: 'ren-3', customerName: 'Kestrel Analytics', renewalDate: '2026-12-15', mrr: 9200, outlook: 'atRisk' },
    { id: 'ren-4', customerName: 'Harbor & Finch', renewalDate: '2026-12-21', mrr: 3600, outlook: 'likely' },
    { id: 'ren-5', customerName: 'Hollow Pines Studio', renewalDate: '2026-12-29', mrr: 650, outlook: 'atRisk' },
  ],
  payments: [
    { id: 'pay-1', customerName: 'Skyline Corp', paidAt: '2026-12-03', amount: 4500, status: 'succeeded' },
    { id: 'pay-2', customerName: 'Nova Kine', paidAt: '2026-12-02', amount: 1280, status: 'succeeded' },
    { id: 'pay-3', customerName: 'Apex Digital', paidAt: '2026-12-02', amount: 8900, status: 'succeeded' },
    { id: 'pay-4', customerName: 'Luna Media', paidAt: '2026-12-01', amount: 1450, status: 'failed' },
    { id: 'pay-5', customerName: 'Vertex Systems', paidAt: '2026-11-30', amount: 6200, status: 'succeeded' },
    { id: 'pay-6', customerName: 'Brightline Studio', paidAt: '2026-11-29', amount: 420, status: 'refunded' },
    { id: 'pay-7', customerName: 'Kestrel Analytics', paidAt: '2026-11-28', amount: 2150, status: 'succeeded' },
  ],
};

export const MRR_MOVEMENT_MOCK: Readonly<Record<DashboardRange, MrrMovement>> = {
  '7d': {
    range: '7d',
    previousTotals: { newMrr: 1180, expansionMrr: 420, churnedMrr: 690 },
    points: [
      { periodStart: '2026-11-27', newMrr: 240, expansionMrr: 80, churnedMrr: 150 },
      { periodStart: '2026-11-28', newMrr: 210, expansionMrr: 90, churnedMrr: 60 },
      { periodStart: '2026-11-29', newMrr: 60, expansionMrr: 20, churnedMrr: 10 },
      { periodStart: '2026-11-30', newMrr: 40, expansionMrr: 30, churnedMrr: 0 },
      { periodStart: '2026-12-01', newMrr: 260, expansionMrr: 90, churnedMrr: 70 },
      { periodStart: '2026-12-02', newMrr: 180, expansionMrr: 70, churnedMrr: 40 },
      { periodStart: '2026-12-03', newMrr: 120, expansionMrr: 50, churnedMrr: 20 },
    ],
  },
  '12w': {
    range: '12w',
    previousTotals: { newMrr: 14600, expansionMrr: 5300, churnedMrr: 9300 },
    points: [
      { periodStart: '2026-09-14', newMrr: 1250, expansionMrr: 450, churnedMrr: 700 },
      { periodStart: '2026-09-21', newMrr: 1320, expansionMrr: 470, churnedMrr: 820 },
      { periodStart: '2026-09-28', newMrr: 1380, expansionMrr: 500, churnedMrr: 760 },
      { periodStart: '2026-10-05', newMrr: 1290, expansionMrr: 480, churnedMrr: 900 },
      { periodStart: '2026-10-12', newMrr: 1410, expansionMrr: 520, churnedMrr: 780 },
      { periodStart: '2026-10-19', newMrr: 1350, expansionMrr: 490, churnedMrr: 840 },
      { periodStart: '2026-10-26', newMrr: 1460, expansionMrr: 510, churnedMrr: 870 },
      { periodStart: '2026-11-02', newMrr: 1300, expansionMrr: 470, churnedMrr: 930 },
      { periodStart: '2026-11-09', newMrr: 1390, expansionMrr: 530, churnedMrr: 810 },
      { periodStart: '2026-11-16', newMrr: 1280, expansionMrr: 460, churnedMrr: 880 },
      { periodStart: '2026-11-23', newMrr: 1350, expansionMrr: 500, churnedMrr: 860 },
      { periodStart: '2026-11-30', newMrr: 700, expansionMrr: 260, churnedMrr: 330 },
    ],
  },
  '12m': {
    range: '12m',
    previousTotals: { newMrr: 46200, expansionMrr: 15900, churnedMrr: 29400 },
    points: REVENUE_HISTORY_MOCK.months,
  },
};
