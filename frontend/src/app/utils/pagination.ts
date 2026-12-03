export interface PageWindow<T> {
  readonly items: readonly T[];
  readonly page: number;
  readonly pageCount: number;
  readonly total: number;
  readonly firstIndex: number;
  readonly lastIndex: number;
}

export function paginate<T>(items: readonly T[], requestedPage: number, pageSize: number): PageWindow<T> {
  const total = items.length;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(Math.max(1, requestedPage), pageCount);
  const start = (page - 1) * pageSize;
  const pageItems = items.slice(start, start + pageSize);
  return {
    items: pageItems,
    page,
    pageCount,
    total,
    firstIndex: total === 0 ? 0 : start + 1,
    lastIndex: start + pageItems.length,
  };
}
