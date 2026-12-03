import { MrrMovementPoint, MrrMovementTotals } from '../models/dashboard';

export function sumMovement(points: readonly MrrMovementPoint[]): MrrMovementTotals {
  return points.reduce<MrrMovementTotals>(
    (totals, point) => ({
      newMrr: totals.newMrr + point.newMrr,
      expansionMrr: totals.expansionMrr + point.expansionMrr,
      churnedMrr: totals.churnedMrr + point.churnedMrr,
    }),
    { newMrr: 0, expansionMrr: 0, churnedMrr: 0 },
  );
}

export function changeRatio(current: number, previous: number): number | null {
  return previous === 0 ? null : (current - previous) / previous;
}
