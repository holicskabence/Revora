import { countBy } from './count-by';

describe('countBy', () => {
  it('countBy_MixedKeys_CountsEachKey', () => {
    const counts = countBy(['red', 'blue', 'red'], colour => colour, { red: 0, blue: 0, green: 0 });

    expect(counts).toEqual({ red: 2, blue: 1, green: 0 });
  });

  it('countBy_NoItems_ReturnsTheEmptyCounts', () => {
    const counts = countBy([], (colour: 'red') => colour, { red: 0 });

    expect(counts).toEqual({ red: 0 });
  });
});
