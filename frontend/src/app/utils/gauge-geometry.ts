export interface GaugeGeometry {
  readonly centerX: number;
  readonly centerY: number;
  readonly outerRadius: number;
  readonly innerRadius: number;
  readonly segmentCount: number;
  readonly gapDegrees: number;
}

export interface GaugePiece {
  readonly key: string;
  readonly segmentIndex: number;
  readonly filled: boolean;
  readonly path: string;
}

const HALF_TURN_DEGREES = 180;

export function buildGaugePieces(rate: number, geometry: GaugeGeometry): readonly GaugePiece[] {
  const { segmentCount, gapDegrees } = geometry;
  const span = (HALF_TURN_DEGREES - gapDegrees * (segmentCount - 1)) / segmentCount;
  const pieces: GaugePiece[] = [];
  for (let index = 0; index < segmentCount; index++) {
    const start = HALF_TURN_DEGREES - index * (span + gapDegrees);
    const end = start - span;
    const filledShare = Math.min(1, Math.max(0, rate * segmentCount - index));
    const split = start - span * filledShare;
    if (filledShare > 0) {
      pieces.push({ key: `${index}-filled`, segmentIndex: index, filled: true, path: annularSector(start, split, geometry) });
    }
    if (filledShare < 1) {
      pieces.push({ key: `${index}-empty`, segmentIndex: index, filled: false, path: annularSector(split, end, geometry) });
    }
  }
  return pieces;
}

function annularSector(fromDegrees: number, toDegrees: number, geometry: GaugeGeometry): string {
  const outerFrom = pointAt(geometry.outerRadius, fromDegrees, geometry);
  const outerTo = pointAt(geometry.outerRadius, toDegrees, geometry);
  const innerTo = pointAt(geometry.innerRadius, toDegrees, geometry);
  const innerFrom = pointAt(geometry.innerRadius, fromDegrees, geometry);
  return [
    `M ${outerFrom}`,
    `A ${geometry.outerRadius} ${geometry.outerRadius} 0 0 1 ${outerTo}`,
    `L ${innerTo}`,
    `A ${geometry.innerRadius} ${geometry.innerRadius} 0 0 0 ${innerFrom}`,
    'Z',
  ].join(' ');
}

function pointAt(radius: number, degrees: number, geometry: GaugeGeometry): string {
  const radians = (degrees * Math.PI) / HALF_TURN_DEGREES;
  const x = geometry.centerX + radius * Math.cos(radians);
  const y = geometry.centerY - radius * Math.sin(radians);
  return `${round(x)} ${round(y)}`;
}

function round(value: number): number {
  return Math.round(value * 100) / 100;
}
