import { DashboardRange } from '../../models/dashboard';

export const AXIS_DATE_FORMATS: Readonly<Record<DashboardRange, string>> = { '7d': 'EEE', '30d': 'MMM d', '12w': 'MMM d', '12m': 'MMM' };
export const PERIOD_DATE_FORMATS: Readonly<Record<DashboardRange, string>> = {
  '7d': 'EEEE, MMM d',
  '30d': 'EEEE, MMM d',
  '12w': 'MMM d',
  '12m': 'MMMM y',
};
