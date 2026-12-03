import { buildLinearScale, niceStep, positionPercent } from './chart-scale';

describe('niceStep', () => {
  it('niceStep_SpanOf1000In4Ticks_Returns250', () => {
    const step = niceStep(1000, 4);

    expect(step).toBe(250);
  });

  it('niceStep_SpanOf7300In4Ticks_Returns2000', () => {
    const step = niceStep(7300, 4);

    expect(step).toBe(2000);
  });
});

describe('buildLinearScale', () => {
  it('buildLinearScale_PositiveAndNegativeData_IncludesZeroAndRoundsOutwards', () => {
    const scale = buildLinearScale(-310, 1380);

    expect(scale).toEqual({ min: -500, max: 1500, ticks: [-500, 0, 500, 1000, 1500] });
  });

  it('buildLinearScale_OnlyPositiveData_StartsAtZero', () => {
    const scale = buildLinearScale(200, 900);

    expect(scale.min).toBe(0);
    expect(scale.ticks.at(-1)).toBe(1000);
  });

  it('buildLinearScale_AllZero_ReturnsSingleTick', () => {
    const scale = buildLinearScale(0, 0);

    expect(scale).toEqual({ min: 0, max: 0, ticks: [0] });
  });
});

describe('positionPercent', () => {
  it('positionPercent_ZeroOnScaleFromMinus500To1500_Returns75', () => {
    const scale = buildLinearScale(-500, 1500);

    const position = positionPercent(0, scale);

    expect(position).toBe(75);
  });

  it('positionPercent_EmptyScale_ReturnsZero', () => {
    const scale = buildLinearScale(0, 0);

    const position = positionPercent(0, scale);

    expect(position).toBe(0);
  });
});
