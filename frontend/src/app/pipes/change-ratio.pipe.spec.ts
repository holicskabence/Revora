import { ChangeRatioPipe } from './change-ratio.pipe';

describe('ChangeRatioPipe', () => {
  const pipe = new ChangeRatioPipe();

  it('transform_Growth_ReturnsRatio', () => {
    const ratio = pipe.transform(4500, 4000);

    expect(ratio).toBe(0.125);
  });

  it('transform_NoPreviousValue_ReturnsNull', () => {
    const ratio = pipe.transform(320, 0);

    expect(ratio).toBeNull();
  });
});
