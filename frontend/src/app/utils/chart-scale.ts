const NICE_STEP_FACTORS = [1, 2, 2.5, 5, 10] as const;
const DEFAULT_TICK_COUNT = 4;

export interface LinearScale {
  readonly min: number;
  readonly max: number;
  readonly ticks: readonly number[];
}

export function niceStep(span: number, tickCount: number): number {
  const rawStep = span / tickCount;
  const magnitude = 10 ** Math.floor(Math.log10(rawStep));
  const factor = NICE_STEP_FACTORS.find(candidate => rawStep / magnitude <= candidate) ?? 10;
  return factor * magnitude;
}

export function buildLinearScale(dataMin: number, dataMax: number, tickCount = DEFAULT_TICK_COUNT): LinearScale {
  const low = Math.min(0, dataMin);
  const high = Math.max(0, dataMax);
  if (low === high) {
    return { min: 0, max: 0, ticks: [0] };
  }
  const step = niceStep(high - low, tickCount);
  const min = Math.floor(low / step) * step;
  const max = Math.ceil(high / step) * step;
  const ticks = Array.from({ length: Math.round((max - min) / step) + 1 }, (_, index) => min + index * step);
  return { min, max, ticks };
}

export function positionPercent(value: number, scale: LinearScale): number {
  const span = scale.max - scale.min;
  return span === 0 ? 0 : ((scale.max - value) / span) * 100;
}
