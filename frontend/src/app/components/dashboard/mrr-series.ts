import { MrrMovementTotals } from '../../models/dashboard';
import { TrendPolarity } from '../shared/trend/trend.component';

export interface MrrSeries {
  readonly key: keyof MrrMovementTotals;
  readonly labelKey: string;
  readonly color: string;
  readonly polarity: TrendPolarity;
}

export const MRR_SERIES: readonly MrrSeries[] = [
  { key: 'newMrr', labelKey: 'dashboard.series.new', color: 'var(--clr-chart-1)', polarity: 'upIsGood' },
  { key: 'expansionMrr', labelKey: 'dashboard.series.expansion', color: 'var(--clr-chart-3)', polarity: 'upIsGood' },
  { key: 'churnedMrr', labelKey: 'dashboard.series.churned', color: 'var(--clr-chart-2)', polarity: 'downIsGood' },
];
