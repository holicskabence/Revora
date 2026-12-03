export const ALL_FILTER = 'all';
export type AllFilter = typeof ALL_FILTER;

export interface FilterOption<T extends string> {
  readonly value: T;
  readonly labelKey: string;
  readonly count: number;
}
