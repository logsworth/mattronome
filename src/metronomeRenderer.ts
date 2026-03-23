import { RingGeometry } from "./ringGeometry";

const RING_COLOUR = "#444466";
const BACKGROUND_COLOUR = "#1a1a2e";
const ROTATION_OFFSET = -Math.PI / 2;

export function renderMetronomeFrame(
  renderingContext: CanvasRenderingContext2D,
  canvasWidth: number,
  canvasHeight: number,
  ringGeometry: RingGeometry,
  currentAngleInRadians: number,
  dotColour: string
): void {
  clearCanvas(renderingContext, canvasWidth, canvasHeight);
  drawRingTrack(renderingContext, ringGeometry);
  drawDotMarker(renderingContext, ringGeometry, currentAngleInRadians, dotColour);
}

function clearCanvas(
  renderingContext: CanvasRenderingContext2D,
  canvasWidth: number,
  canvasHeight: number
): void {
  renderingContext.fillStyle = BACKGROUND_COLOUR;
  renderingContext.fillRect(0, 0, canvasWidth, canvasHeight);
}

function drawRingTrack(
  renderingContext: CanvasRenderingContext2D,
  ringGeometry: RingGeometry
): void {
  renderingContext.beginPath();
  renderingContext.arc(
    ringGeometry.centerX,
    ringGeometry.centerY,
    ringGeometry.ringRadius,
    0,
    2 * Math.PI
  );
  renderingContext.strokeStyle = RING_COLOUR;
  renderingContext.lineWidth = ringGeometry.ringStrokeWidth;
  renderingContext.stroke();
}

function drawDotMarker(
  renderingContext: CanvasRenderingContext2D,
  ringGeometry: RingGeometry,
  currentAngleInRadians: number,
  dotColour: string
): void {
  const adjustedAngle = currentAngleInRadians + ROTATION_OFFSET;
  const dotX =
    ringGeometry.centerX +
    ringGeometry.ringRadius * Math.cos(adjustedAngle);
  const dotY =
    ringGeometry.centerY +
    ringGeometry.ringRadius * Math.sin(adjustedAngle);

  renderingContext.beginPath();
  renderingContext.arc(dotX, dotY, ringGeometry.dotRadius, 0, 2 * Math.PI);
  renderingContext.fillStyle = dotColour;
  renderingContext.fill();
}

