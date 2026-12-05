export const MAX_TILT_DEGREES = 6;

export interface Tilt {
  readonly rotateX: number;
  readonly rotateY: number;
  readonly glareX: number;
  readonly glareY: number;
}

export const NO_TILT: Tilt = { rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 };

export function tiltFromPointer(x: number, y: number, maxDegrees: number): Tilt {
  const clampedX = Math.min(1, Math.max(0, x));
  const clampedY = Math.min(1, Math.max(0, y));

  return {
    rotateX: roundToHundredths((0.5 - clampedY) * 2 * maxDegrees),
    rotateY: roundToHundredths((clampedX - 0.5) * 2 * maxDegrees),
    glareX: roundToHundredths(clampedX * 100),
    glareY: roundToHundredths(clampedY * 100),
  };
}

function roundToHundredths(value: number): number {
  return Math.round(value * 100) / 100;
}
