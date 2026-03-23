import { calculateRingGeometry, RingGeometry } from "./ringGeometry";
import { calculateRevolutionState } from "./revolutionTimer";
import { getColourAtIndex, advanceColourIndex } from "./colourSequence";
import { renderMetronomeFrame } from "./metronomeRenderer";

const metronomeCanvas = document.getElementById(
  "metronome-canvas"
) as HTMLCanvasElement;
const renderingContext = metronomeCanvas.getContext("2d");

if (!renderingContext) {
  throw new Error("Could not get 2D rendering context from canvas");
}

let currentRingGeometry: RingGeometry;
let currentColourIndex = 0;
let previousRevolutionCount = 0;
const animationStartTime = performance.now();

function updateCanvasDimensions(): void {
  metronomeCanvas.width = metronomeCanvas.clientWidth * devicePixelRatio;
  metronomeCanvas.height = metronomeCanvas.clientHeight * devicePixelRatio;
  currentRingGeometry = calculateRingGeometry(
    metronomeCanvas.width,
    metronomeCanvas.height
  );
}

updateCanvasDimensions();

// Hidden element for Playwright to track revolution count
const revolutionCounterElement = document.createElement("div");
revolutionCounterElement.id = "revolution-counter";
revolutionCounterElement.dataset.revolutions = "0";
revolutionCounterElement.style.display = "none";
document.body.appendChild(revolutionCounterElement);

function animationLoop(currentTimeInMilliseconds: number): void {
  const revolutionState = calculateRevolutionState(
    currentTimeInMilliseconds,
    animationStartTime,
    previousRevolutionCount
  );

  if (revolutionState.hasCompletedRevolution) {
    currentColourIndex = advanceColourIndex(currentColourIndex);
    previousRevolutionCount = revolutionState.revolutionCount;
    revolutionCounterElement.dataset.revolutions =
      revolutionState.revolutionCount.toString();
  }

  const currentDotColour = getColourAtIndex(currentColourIndex);

  renderMetronomeFrame(
    renderingContext!,
    metronomeCanvas.width,
    metronomeCanvas.height,
    currentRingGeometry,
    revolutionState.currentAngleInRadians,
    currentDotColour
  );

  requestAnimationFrame(animationLoop);
}

window.addEventListener("resize", updateCanvasDimensions);

requestAnimationFrame(animationLoop);

