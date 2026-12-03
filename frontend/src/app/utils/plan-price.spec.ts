import { planPrice } from './plan-price';

describe('planPrice', () => {
  it('planPrice_Monthly_BillsTheMonthlyPrice', () => {
    const price = planPrice(149, 'monthly');

    expect(price).toEqual({ perMonth: 149, billedAmount: 149 });
  });

  it('planPrice_Yearly_ChargesTenMonthsAndSpreadsThemOverTwelve', () => {
    const price = planPrice(149, 'yearly');

    expect(price).toEqual({ perMonth: 124, billedAmount: 1490 });
  });
});
