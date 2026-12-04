import { isSubscriptionPlan } from './plan';

describe('isSubscriptionPlan', () => {
  it('isSubscriptionPlan_KnownPlan_ReturnsTrue', () => {
    expect(isSubscriptionPlan('growth')).toBe(true);
  });

  it('isSubscriptionPlan_AddOnsOrMissing_ReturnsFalse', () => {
    expect([isSubscriptionPlan('addOns'), isSubscriptionPlan(undefined)]).toEqual([false, false]);
  });
});
