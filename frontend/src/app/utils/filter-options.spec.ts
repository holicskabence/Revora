import { buildFilterOptions } from './filter-options';

describe('buildFilterOptions', () => {
  it('buildFilterOptions_Counts_StartsWithAllAndItsTotal', () => {
    const options = buildFilterOptions(['paid', 'overdue'], { paid: 4, overdue: 1 }, 'invoices.filters.option');

    expect(options).toEqual([
      { value: 'all', labelKey: 'invoices.filters.option.all', count: 5 },
      { value: 'paid', labelKey: 'invoices.filters.option.paid', count: 4 },
      { value: 'overdue', labelKey: 'invoices.filters.option.overdue', count: 1 },
    ]);
  });
});
