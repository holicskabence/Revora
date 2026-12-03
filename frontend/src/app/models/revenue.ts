import { MrrMovementPoint } from './dashboard';

export interface RevenueHistory {
  readonly startingMrr: number;
  readonly months: readonly MrrMovementPoint[];
  readonly netRevenueRetention: number;
  readonly activeAccounts: number;
}

export interface MrrBridgeRow extends MrrMovementPoint {
  readonly startingMrr: number;
  readonly netChange: number;
  readonly endingMrr: number;
}
