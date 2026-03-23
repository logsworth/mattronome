const MILLISECONDS_PER_REVOLUTION = 1000;
const FULL_CIRCLE_IN_RADIANS = 2 * Math.PI;

export interface RevolutionState {
  currentAngleInRadians: number;
  revolutionCount: number;
  hasCompletedRevolution: boolean;
}

export function calculateRevolutionState(
  currentTimeInMilliseconds: number,
  animationStartTimeInMilliseconds: number,
  previousRevolutionCount: number
): RevolutionState {
  const elapsedMilliseconds =
    currentTimeInMilliseconds - animationStartTimeInMilliseconds;
  const totalRevolutionsElapsed = Math.floor(
    elapsedMilliseconds / MILLISECONDS_PER_REVOLUTION
  );
  const revolutionProgress =
    (elapsedMilliseconds % MILLISECONDS_PER_REVOLUTION) /
    MILLISECONDS_PER_REVOLUTION;
  const currentAngleInRadians = revolutionProgress * FULL_CIRCLE_IN_RADIANS;
  const hasCompletedRevolution =
    totalRevolutionsElapsed > previousRevolutionCount;

  return {
    currentAngleInRadians,
    revolutionCount: totalRevolutionsElapsed,
    hasCompletedRevolution,
  };
}

