const COLOUR_PALETTE: readonly string[] = [
  "#FF4136", // red
  "#FF851B", // orange
  "#FFDC00", // yellow
  "#2ECC40", // green
  "#0074D9", // blue
  "#B10DC9", // purple
] as const;

export function getColourAtIndex(colourIndex: number): string {
  const wrappedIndex = colourIndex % COLOUR_PALETTE.length;
  return COLOUR_PALETTE[wrappedIndex];
}

export function advanceColourIndex(currentColourIndex: number): number {
  return (currentColourIndex + 1) % COLOUR_PALETTE.length;
}

export function getColourPaletteLength(): number {
  return COLOUR_PALETTE.length;
}

