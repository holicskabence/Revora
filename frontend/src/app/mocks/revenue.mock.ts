import { RevenueHistory } from '../models/revenue';

export const REVENUE_HISTORY_MOCK: RevenueHistory = {
  startingMrr: 84580,
  netRevenueRetention: 1.08,
  activeAccounts: 678,
  months: [
    { periodStart: '2026-01-01', newMrr: 6200, expansionMrr: 1500, churnedMrr: 2400 },
    { periodStart: '2026-02-01', newMrr: 4300, expansionMrr: 1300, churnedMrr: 2900 },
    { periodStart: '2026-03-01', newMrr: 5100, expansionMrr: 1900, churnedMrr: 2200 },
    { periodStart: '2026-04-01', newMrr: 3900, expansionMrr: 1200, churnedMrr: 3600 },
    { periodStart: '2026-05-01', newMrr: 4400, expansionMrr: 1700, churnedMrr: 4900 },
    { periodStart: '2026-06-01', newMrr: 5600, expansionMrr: 2300, churnedMrr: 2700 },
    { periodStart: '2026-07-01', newMrr: 3600, expansionMrr: 1400, churnedMrr: 3300 },
    { periodStart: '2026-08-01', newMrr: 3800, expansionMrr: 1600, churnedMrr: 2600 },
    { periodStart: '2026-09-01', newMrr: 7900, expansionMrr: 2600, churnedMrr: 3100 },
    { periodStart: '2026-10-01', newMrr: 6400, expansionMrr: 2900, churnedMrr: 4740 },
    { periodStart: '2026-11-01', newMrr: 6200, expansionMrr: 2500, churnedMrr: 3900 },
    { periodStart: '2026-12-01', newMrr: 1030, expansionMrr: 390, churnedMrr: 510 },
  ],
};
