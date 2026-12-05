import { MrrMovementPoint } from '../models/dashboard';
import { buildMrrBridge, buildMrrBridgeEndingAt, netMovement } from './mrr-bridge';

function aMonth(overrides: Partial<MrrMovementPoint> = {}): MrrMovementPoint {
  return { periodStart: '2026-01-01', newMrr: 500, expansionMrr: 200, churnedMrr: 100, ...overrides };
}

describe('netMovement', () => {
  it('netMovement_NewExpansionAndChurn_AddsGainsAndSubtractsChurn', () => {
    const net = netMovement(aMonth());

    expect(net).toBe(600);
  });
});

describe('buildMrrBridge', () => {
  it('buildMrrBridge_TwoMonths_CarriesEndingIntoNextStart', () => {
    const rows = buildMrrBridge(10000, [aMonth(), aMonth({ periodStart: '2026-02-01', churnedMrr: 900 })]);

    expect(rows.map(row => [row.startingMrr, row.netChange, row.endingMrr])).toEqual([
      [10000, 600, 10600],
      [10600, -200, 10400],
    ]);
  });

  it('buildMrrBridgeEndingAt_KnownEnding_WorksBackToTheStart', () => {
    const rows = buildMrrBridgeEndingAt(10400, [aMonth(), aMonth({ periodStart: '2026-02-01', churnedMrr: 900 })]);

    expect(rows[0].startingMrr).toBe(10000);
    expect(rows.at(-1)?.endingMrr).toBe(10400);
  });

  it('buildMrrBridge_NoMonths_ReturnsNoRows', () => {
    const rows = buildMrrBridge(10000, []);

    expect(rows).toEqual([]);
  });
});
