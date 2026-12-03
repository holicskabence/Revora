import { RevenueHistory } from '../models/revenue';

export const REVENUE_HISTORY_MOCK: RevenueHistory = {
  startingMrr: 84580,
  netRevenueRetention: 1.08,
  activeAccounts: 678,
  months: [
    { periodStart: '2026-01-01', newMrr: 4300, expansionMrr: 1400, churnedMrr: 2600 },
    { periodStart: '2026-02-01', newMrr: 4100, expansionMrr: 1500, churnedMrr: 2300 },
    { periodStart: '2026-03-01', newMrr: 4800, expansionMrr: 1600, churnedMrr: 2700 },
    { periodStart: '2026-04-01', newMrr: 4900, expansionMrr: 1700, churnedMrr: 2500 },
    { periodStart: '2026-05-01', newMrr: 4500, expansionMrr: 1600, churnedMrr: 3100 },
    { periodStart: '2026-06-01', newMrr: 5200, expansionMrr: 1800, churnedMrr: 2800 },
    { periodStart: '2026-07-01', newMrr: 4900, expansionMrr: 1900, churnedMrr: 3000 },
    { periodStart: '2026-08-01', newMrr: 5500, expansionMrr: 1900, churnedMrr: 3200 },
    { periodStart: '2026-09-01', newMrr: 5300, expansionMrr: 2000, churnedMrr: 2900 },
    { periodStart: '2026-10-01', newMrr: 5800, expansionMrr: 2100, churnedMrr: 3400 },
    { periodStart: '2026-11-01', newMrr: 5600, expansionMrr: 2050, churnedMrr: 3720 },
    { periodStart: '2026-12-01', newMrr: 560, expansionMrr: 210, churnedMrr: 130 },
  ],
};
