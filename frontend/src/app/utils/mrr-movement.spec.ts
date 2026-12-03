import { MrrMovementPoint } from '../models/dashboard';
import { changeRatio, sumMovement } from './mrr-movement';

function aPoint(overrides: Partial<MrrMovementPoint> = {}): MrrMovementPoint {
  return { periodStart: '2026-12-01', newMrr: 100, expansionMrr: 50, churnedMrr: 20, ...overrides };
}

describe('sumMovement', () => {
  it('sumMovement_SeveralPoints_AddsEachSeries', () => {
    const points = [aPoint(), aPoint({ newMrr: 300, expansionMrr: 0, churnedMrr: 80 })];

    const totals = sumMovement(points);

    expect(totals).toEqual({ newMrr: 400, expansionMrr: 50, churnedMrr: 100 });
  });

  it('sumMovement_NoPoints_ReturnsZeros', () => {
    const totals = sumMovement([]);

    expect(totals).toEqual({ newMrr: 0, expansionMrr: 0, churnedMrr: 0 });
  });
});

describe('changeRatio', () => {
  it('changeRatio_Increase_ReturnsPositiveRatio', () => {
    const ratio = changeRatio(150, 100);

    expect(ratio).toBe(0.5);
  });

  it('changeRatio_Decrease_ReturnsNegativeRatio', () => {
    const ratio = changeRatio(75, 100);

    expect(ratio).toBe(-0.25);
  });

  it('changeRatio_PreviousZero_ReturnsNull', () => {
    const ratio = changeRatio(75, 0);

    expect(ratio).toBeNull();
  });
});
