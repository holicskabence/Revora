import { buildMrrBridge } from './mrr-bridge';
import { buildMrrWaterfall } from './mrr-waterfall';

const MONTHS = [
  { periodStart: '2026-01-01', newMrr: 600, expansionMrr: 100, churnedMrr: 200 },
  { periodStart: '2026-02-01', newMrr: 400, expansionMrr: 300, churnedMrr: 500 },
];

describe('buildMrrWaterfall', () => {
  it('buildMrrWaterfall_NoMonths_ReturnsNoSteps', () => {
    const steps = buildMrrWaterfall([]);

    expect(steps).toEqual([]);
  });

  it('buildMrrWaterfall_Year_StartsAtTheOpeningAndEndsAtTheClosingMrr', () => {
    const rows = buildMrrBridge(10000, MONTHS);

    const steps = buildMrrWaterfall(rows);

    expect(steps[0]).toEqual({ key: 'opening', kind: 'total', value: 10000, from: 0, to: 10000 });
    expect(steps.at(-1)).toEqual({ key: 'closing', kind: 'total', value: 10700, from: 0, to: 10700 });
  });

  it('buildMrrWaterfall_Year_StacksTheGainsUpAndTheChurnDown', () => {
    const rows = buildMrrBridge(10000, MONTHS);

    const steps = buildMrrWaterfall(rows);

    expect(steps.slice(1, 4)).toEqual([
      { key: 'newMrr', kind: 'gain', value: 1000, from: 10000, to: 11000 },
      { key: 'expansionMrr', kind: 'gain', value: 400, from: 11000, to: 11400 },
      { key: 'churnedMrr', kind: 'loss', value: 700, from: 11400, to: 10700 },
    ]);
  });
});
