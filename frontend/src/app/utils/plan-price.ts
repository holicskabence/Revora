import { PlanPrice } from '../models/pricing';
import { BillingInterval } from '../models/subscription';
import { MONTHS_PER_YEAR } from './calendar';

const MONTHS_CHARGED_PER_YEAR = 10;

export function planPrice(monthlyPrice: number, interval: BillingInterval): PlanPrice {
  if (interval === 'monthly') {
    return { perMonth: monthlyPrice, billedAmount: monthlyPrice };
  }
  const billedAmount = monthlyPrice * MONTHS_CHARGED_PER_YEAR;
  return { perMonth: Math.round(billedAmount / MONTHS_PER_YEAR), billedAmount };
}
