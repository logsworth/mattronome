export interface RingGeometry {
  centerX: number;
  centerY: number;
  ringRadius: number;
  dotRadius: number;
  ringStrokeWidth: number;
}

export function calculateRingGeometry(
  canvasWidth: number,
  canvasHeight: number
): RingGeometry {
  const smallerDimension = Math.min(canvasWidth, canvasHeight);
  const ringRadius = smallerDimension * 0.4;
  const dotRadius = ringRadius * 0.08;
  const ringStrokeWidth = ringRadius * 0.03;

  return {
    centerX: canvasWidth / 2,
    centerY: canvasHeight / 2,
    ringRadius,
    dotRadius,
    ringStrokeWidth,
  };
}

