import { paginate } from './pagination';

const TEN_ITEMS = Array.from({ length: 10 }, (_, index) => index + 1);

describe('paginate', () => {
  it('paginate_FirstPage_ReturnsFirstSlice', () => {
    const window = paginate(TEN_ITEMS, 1, 4);

    expect(window.items).toEqual([1, 2, 3, 4]);
    expect(window.pageCount).toBe(3);
    expect(window.firstIndex).toBe(1);
    expect(window.lastIndex).toBe(4);
  });

  it('paginate_LastPartialPage_ReturnsRemainingItems', () => {
    const window = paginate(TEN_ITEMS, 3, 4);

    expect(window.items).toEqual([9, 10]);
    expect(window.firstIndex).toBe(9);
    expect(window.lastIndex).toBe(10);
  });

  it('paginate_PageBeyondLast_FallsBackToLastPage', () => {
    const window = paginate(TEN_ITEMS, 7, 4);

    expect(window.page).toBe(3);
    expect(window.items).toEqual([9, 10]);
  });

  it('paginate_NoItems_ReturnsOneEmptyPage', () => {
    const window = paginate([], 1, 4);

    expect(window).toEqual({ items: [], page: 1, pageCount: 1, total: 0, firstIndex: 0, lastIndex: 0 });
  });
});
