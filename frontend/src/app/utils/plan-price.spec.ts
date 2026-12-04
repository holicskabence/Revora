import { planPrice } from './plan-price';

describe('planPrice', () => {
  it('planPrice_Monthly_BillsTheMonthlyPriceWithoutSaving', () => {
    const price = planPrice(149, 'monthly');

    expect(price).toEqual({ perMonth: 149, billedAmount: 149, regularPerMonth: 149, yearlySaving: 0 });
  });

  it('planPrice_Yearly_ChargesTenMonthsAndSpreadsThemOverTwelve', () => {
    const price = planPrice(149, 'yearly');

    expect(price).toEqual(expect.objectContaining({ perMonth: 124, billedAmount: 1490, regularPerMonth: 149 }));
  });

  it('planPrice_Yearly_SavesTwoMonths', () => {
    const price = planPrice(149, 'yearly');

    expect(price.yearlySaving).toBe(298);
  });
});
