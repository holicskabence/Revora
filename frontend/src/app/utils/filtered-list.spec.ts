import { signal } from '@angular/core';
import { FilteredList } from './filtered-list';

interface Fruit {
  readonly name: string;
  readonly colour: 'red' | 'yellow';
}

type ColourFilter = 'all' | Fruit['colour'];

function aFruitList(fruits: readonly Fruit[], pageSize = 10): FilteredList<Fruit, ColourFilter> {
  return new FilteredList<Fruit, ColourFilter>(signal(fruits), {
    allFilter: 'all',
    pageSize,
    matchesFilter: (fruit, colour) => fruit.colour === colour,
    searchableText: fruit => [fruit.name],
  });
}

const FRUITS: readonly Fruit[] = [
  { name: 'Apple', colour: 'red' },
  { name: 'Banana', colour: 'yellow' },
  { name: 'Cherry', colour: 'red' },
];

describe('FilteredList', () => {
  it('filtered_QueryAndFilter_AppliesBoth', () => {
    const list = aFruitList(FRUITS);

    list.setFilter('red');
    list.setQuery('ch');

    expect(list.filtered().map(fruit => fruit.name)).toEqual(['Cherry']);
  });

  it('setQuery_OnLaterPage_GoesBackToFirstPage', () => {
    const list = aFruitList(FRUITS, 1);
    list.setPage(3);

    list.setQuery('a');

    expect(list.pageWindow().page).toBe(1);
  });

  it('clear_AfterFiltering_ShowsEverything', () => {
    const list = aFruitList(FRUITS);
    list.setFilter('yellow');
    list.setQuery('ban');

    list.clear();

    expect(list.hasFilters()).toBe(false);
    expect(list.filtered().length).toBe(3);
  });
});
