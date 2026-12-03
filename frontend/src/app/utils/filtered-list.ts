import { Signal, computed, signal } from '@angular/core';
import { paginate } from './pagination';

export interface FilteredListOptions<T, TFilter extends string> {
  readonly allFilter: TFilter;
  readonly pageSize: number;
  readonly matchesFilter: (item: T, filter: TFilter) => boolean;
  readonly searchableText: (item: T) => readonly string[];
}

export class FilteredList<T, TFilter extends string> {
  private readonly querySignal = signal('');
  private readonly filterSignal;
  private readonly pageSignal = signal(1);

  readonly query = this.querySignal.asReadonly();
  readonly filter;
  readonly hasFilters;
  readonly filtered;
  readonly pageWindow;

  constructor(
    items: Signal<readonly T[]>,
    private readonly options: FilteredListOptions<T, TFilter>,
  ) {
    this.filterSignal = signal<TFilter>(options.allFilter);
    this.filter = this.filterSignal.asReadonly();
    this.hasFilters = computed(() => this.querySignal().trim() !== '' || this.filterSignal() !== options.allFilter);
    this.filtered = computed(() => {
      const query = this.querySignal().trim().toLocaleLowerCase();
      const filter = this.filterSignal();
      return items().filter(
        item => (filter === options.allFilter || options.matchesFilter(item, filter)) && this.matchesQuery(item, query),
      );
    });
    this.pageWindow = computed(() => paginate(this.filtered(), this.pageSignal(), options.pageSize));
  }

  setQuery(query: string): void {
    this.querySignal.set(query);
    this.pageSignal.set(1);
  }

  setFilter(filter: TFilter): void {
    this.filterSignal.set(filter);
    this.pageSignal.set(1);
  }

  setPage(page: number): void {
    this.pageSignal.set(page);
  }

  clear(): void {
    this.setQuery('');
    this.setFilter(this.options.allFilter);
  }

  private matchesQuery(item: T, query: string): boolean {
    return query === '' || this.options.searchableText(item).some(text => text.toLocaleLowerCase().includes(query));
  }
}
