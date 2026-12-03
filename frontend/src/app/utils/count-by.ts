export function countBy<T, K extends string>(
  items: readonly T[],
  keyOf: (item: T) => K,
  emptyCounts: Readonly<Record<K, number>>,
): Readonly<Record<K, number>> {
  return items.reduce((counts, item) => {
    const key = keyOf(item);
    return { ...counts, [key]: counts[key] + 1 };
  }, emptyCounts);
}
