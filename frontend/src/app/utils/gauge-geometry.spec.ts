import { GaugeGeometry, buildGaugePieces } from './gauge-geometry';

const GEOMETRY: GaugeGeometry = { centerX: 100, centerY: 100, outerRadius: 90, innerRadius: 60, segmentCount: 5, gapDegrees: 5 };

describe('buildGaugePieces', () => {
  it('buildGaugePieces_Zero_LeavesEverySegmentEmpty', () => {
    const pieces = buildGaugePieces(0, GEOMETRY);

    expect(pieces.map(piece => piece.filled)).toEqual([false, false, false, false, false]);
  });

  it('buildGaugePieces_Full_FillsEverySegment', () => {
    const pieces = buildGaugePieces(1, GEOMETRY);

    expect(pieces.every(piece => piece.filled)).toBe(true);
    expect(pieces.length).toBe(5);
  });

  it('buildGaugePieces_NinetyPercent_SplitsTheLastSegment', () => {
    const pieces = buildGaugePieces(0.9, GEOMETRY);

    expect(pieces.filter(piece => piece.segmentIndex === 4).map(piece => piece.filled)).toEqual([true, false]);
  });

  it('buildGaugePieces_FirstSegment_StartsAtTheLeftEdge', () => {
    const pieces = buildGaugePieces(1, GEOMETRY);

    expect(pieces[0].path.startsWith('M 10 100')).toBe(true);
  });
});
