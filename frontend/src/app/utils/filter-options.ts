import { ALL_FILTER, AllFilter, FilterOption } from '../models/filter-option';

export function buildFilterOptions<T extends string>(
  values: readonly T[],
  counts: Readonly<Record<T, number>>,
  labelKeyPrefix: string,
): readonly FilterOption<T | AllFilter>[] {
  const total = values.reduce((sum, value) => sum + counts[value], 0);
  return [
    { value: ALL_FILTER, labelKey: `${labelKeyPrefix}.${ALL_FILTER}`, count: total },
    ...values.map(value => ({ value, labelKey: `${labelKeyPrefix}.${value}`, count: counts[value] })),
  ];
}
