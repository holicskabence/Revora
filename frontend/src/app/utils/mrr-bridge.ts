import { MrrMovementPoint } from '../models/dashboard';
import { MrrBridgeRow } from '../models/revenue';

export function netMovement(point: MrrMovementPoint): number {
  return point.newMrr + point.expansionMrr - point.churnedMrr;
}

export function buildMrrBridgeEndingAt(endingMrr: number, points: readonly MrrMovementPoint[]): readonly MrrBridgeRow[] {
  const totalNet = points.reduce((sum, point) => sum + netMovement(point), 0);
  return buildMrrBridge(endingMrr - totalNet, points);
}

export function buildMrrBridge(startingMrr: number, points: readonly MrrMovementPoint[]): readonly MrrBridgeRow[] {
  const rows: MrrBridgeRow[] = [];
  let opening = startingMrr;
  for (const point of points) {
    const netChange = netMovement(point);
    rows.push({ ...point, startingMrr: opening, netChange, endingMrr: opening + netChange });
    opening += netChange;
  }
  return rows;
}
