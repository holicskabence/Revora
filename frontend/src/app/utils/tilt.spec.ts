import { NO_TILT, tiltFromPointer } from './tilt';

describe('tiltFromPointer', () => {
  it('tiltFromPointer_Centre_StaysFlat', () => {
    const tilt = tiltFromPointer(0.5, 0.5, 6);

    expect(tilt).toEqual(NO_TILT);
  });

  it('tiltFromPointer_TopRightCorner_TiltsTowardsThePointerByTheMaximum', () => {
    const tilt = tiltFromPointer(1, 0, 6);

    expect(tilt).toEqual({ rotateX: 6, rotateY: 6, glareX: 100, glareY: 0 });
  });

  it('tiltFromPointer_BottomLeftQuarter_TiltsProportionally', () => {
    const tilt = tiltFromPointer(0.25, 0.75, 8);

    expect(tilt).toEqual({ rotateX: -4, rotateY: -4, glareX: 25, glareY: 75 });
  });

  it('tiltFromPointer_PointerOutsideTheElement_ClampsToTheEdge', () => {
    const tilt = tiltFromPointer(1.4, -0.3, 6);

    expect(tilt).toEqual(tiltFromPointer(1, 0, 6));
  });
});
