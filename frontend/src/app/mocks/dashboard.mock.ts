import { DashboardOverview, DashboardRange, MrrMovement } from '../models/dashboard';

export const DASHBOARD_OVERVIEW_MOCK: DashboardOverview = {
  currentMrr: 127450,
  mrrChangeRatio: 0.032,
  revenueTarget: { achieved: 34600, target: 45000, periodStart: '2026-10-01', periodEnd: '2026-12-31' },
  outstanding: { amount: 14200, invoiceCount: 8, overdueAmount: 3150, overdueCount: 3 },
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
    { id: 'pay-4', customerName: 'Luna Media', paidAt: '2026-12-01', amount: 3150, status: 'failed' },
    { id: 'pay-5', customerName: 'Vertex Systems', paidAt: '2026-11-30', amount: 6200, status: 'succeeded' },
    { id: 'pay-6', customerName: 'Brightline Studio', paidAt: '2026-11-29', amount: 420, status: 'refunded' },
    { id: 'pay-7', customerName: 'Kestrel Analytics', paidAt: '2026-11-28', amount: 2150, status: 'succeeded' },
  ],
};

export const MRR_MOVEMENT_MOCK: Readonly<Record<DashboardRange, MrrMovement>> = {
  '7d': {
    range: '7d',
    previousTotals: { newMrr: 3980, expansionMrr: 1460, churnedMrr: 1190 },
    points: [
      { periodStart: '2026-11-27', newMrr: 620, expansionMrr: 180, churnedMrr: 140 },
      { periodStart: '2026-11-28', newMrr: 540, expansionMrr: 240, churnedMrr: 90 },
      { periodStart: '2026-11-29', newMrr: 210, expansionMrr: 60, churnedMrr: 40 },
      { periodStart: '2026-11-30', newMrr: 180, expansionMrr: 90, churnedMrr: 0 },
      { periodStart: '2026-12-01', newMrr: 960, expansionMrr: 420, churnedMrr: 310 },
      { periodStart: '2026-12-02', newMrr: 880, expansionMrr: 310, churnedMrr: 260 },
      { periodStart: '2026-12-03', newMrr: 790, expansionMrr: 380, churnedMrr: 120 },
    ],
  },
  '12w': {
    range: '12w',
    previousTotals: { newMrr: 41200, expansionMrr: 15800, churnedMrr: 12900 },
    points: [
      { periodStart: '2026-09-14', newMrr: 3400, expansionMrr: 1200, churnedMrr: 900 },
      { periodStart: '2026-09-21', newMrr: 3800, expansionMrr: 1500, churnedMrr: 1100 },
      { periodStart: '2026-09-28', newMrr: 4100, expansionMrr: 1100, churnedMrr: 1600 },
      { periodStart: '2026-10-05', newMrr: 3600, expansionMrr: 1700, churnedMrr: 800 },
      { periodStart: '2026-10-12', newMrr: 4400, expansionMrr: 1300, churnedMrr: 1200 },
      { periodStart: '2026-10-19', newMrr: 3900, expansionMrr: 1900, churnedMrr: 1000 },
      { periodStart: '2026-10-26', newMrr: 4700, expansionMrr: 1400, churnedMrr: 1500 },
      { periodStart: '2026-11-02', newMrr: 5100, expansionMrr: 1800, churnedMrr: 900 },
      { periodStart: '2026-11-09', newMrr: 4300, expansionMrr: 2100, churnedMrr: 1300 },
      { periodStart: '2026-11-16', newMrr: 4900, expansionMrr: 1600, churnedMrr: 1100 },
      { periodStart: '2026-11-23', newMrr: 5400, expansionMrr: 2000, churnedMrr: 1400 },
      { periodStart: '2026-11-30', newMrr: 4180, expansionMrr: 1680, churnedMrr: 960 },
    ],
  },
  '12m': {
    range: '12m',
    previousTotals: { newMrr: 142000, expansionMrr: 51000, churnedMrr: 47500 },
    points: [
      { periodStart: '2026-01-01', newMrr: 12400, expansionMrr: 3900, churnedMrr: 4100 },
      { periodStart: '2026-02-01', newMrr: 11800, expansionMrr: 4200, churnedMrr: 3600 },
      { periodStart: '2026-03-01', newMrr: 13900, expansionMrr: 4600, churnedMrr: 4400 },
      { periodStart: '2026-04-01', newMrr: 14600, expansionMrr: 5100, churnedMrr: 3900 },
      { periodStart: '2026-05-01', newMrr: 13200, expansionMrr: 4800, churnedMrr: 5200 },
      { periodStart: '2026-06-01', newMrr: 15400, expansionMrr: 5500, churnedMrr: 4300 },
      { periodStart: '2026-07-01', newMrr: 14100, expansionMrr: 5900, churnedMrr: 4700 },
      { periodStart: '2026-08-01', newMrr: 16200, expansionMrr: 6100, churnedMrr: 5100 },
      { periodStart: '2026-09-01', newMrr: 15800, expansionMrr: 6400, churnedMrr: 4600 },
      { periodStart: '2026-10-01', newMrr: 17600, expansionMrr: 6900, churnedMrr: 5300 },
      { periodStart: '2026-11-01', newMrr: 18900, expansionMrr: 7300, churnedMrr: 4900 },
      { periodStart: '2026-12-01', newMrr: 2280, expansionMrr: 1110, churnedMrr: 690 },
    ],
  },
};
