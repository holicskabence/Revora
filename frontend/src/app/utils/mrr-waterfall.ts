import { MrrBridgeRow } from '../models/revenue';

export const WATERFALL_STEP_KEYS = ['opening', 'newMrr', 'expansionMrr', 'churnedMrr', 'closing'] as const;
export type WaterfallStepKey = (typeof WATERFALL_STEP_KEYS)[number];

export const WATERFALL_STEP_KINDS = ['total', 'gain', 'loss'] as const;
export type WaterfallStepKind = (typeof WATERFALL_STEP_KINDS)[number];

export interface WaterfallStep {
  readonly key: WaterfallStepKey;
  readonly kind: WaterfallStepKind;
  readonly value: number;
  readonly from: number;
  readonly to: number;
}

export function buildMrrWaterfall(rows: readonly MrrBridgeRow[]): readonly WaterfallStep[] {
  const first = rows.at(0);
  const last = rows.at(-1);
  if (!first || !last) {
    return [];
  }

  const newMrr = rows.reduce((sum, row) => sum + row.newMrr, 0);
  const expansionMrr = rows.reduce((sum, row) => sum + row.expansionMrr, 0);
  const churnedMrr = rows.reduce((sum, row) => sum + row.churnedMrr, 0);
  const afterNew = first.startingMrr + newMrr;
  const afterExpansion = afterNew + expansionMrr;

  return [
    { key: 'opening', kind: 'total', value: first.startingMrr, from: 0, to: first.startingMrr },
    { key: 'newMrr', kind: 'gain', value: newMrr, from: first.startingMrr, to: afterNew },
    { key: 'expansionMrr', kind: 'gain', value: expansionMrr, from: afterNew, to: afterExpansion },
    { key: 'churnedMrr', kind: 'loss', value: churnedMrr, from: afterExpansion, to: afterExpansion - churnedMrr },
    { key: 'closing', kind: 'total', value: last.endingMrr, from: 0, to: last.endingMrr },
  ];
}
