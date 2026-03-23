import { test, expect } from "@playwright/test";

test.describe("Colour Change Per Revolution (US2)", () => {
  test("dot colour changes after a revolution completes", async ({ page }) => {
    await page.goto("/");
    await page.waitForTimeout(300);

    // Sample dot colour at ~0.5s into a revolution, then again after
    // the revolution completes (at ~1.5s) — colours should differ
    const firstDotColour = await extractDominantNonBackgroundColour(page);

    // Wait for at least one full revolution to complete
    await page.waitForTimeout(1200);

    const secondDotColour = await extractDominantNonBackgroundColour(page);

    expect(firstDotColour).not.toBeNull();
    expect(secondDotColour).not.toBeNull();
    expect(firstDotColour).not.toEqual(secondDotColour);
  });

  test("colour changes on consecutive revolutions are distinct", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForTimeout(200);

    const observedColours: string[] = [];

    for (let revolution = 0; revolution < 4; revolution++) {
      await page.waitForTimeout(1000);
      const dotColour = await extractDominantNonBackgroundColour(page);
      if (dotColour) {
        observedColours.push(dotColour);
      }
    }

    expect(observedColours.length).toBeGreaterThanOrEqual(3);

    // No two consecutive colours should be the same
    for (let i = 1; i < observedColours.length; i++) {
      expect(observedColours[i]).not.toEqual(observedColours[i - 1]);
    }
  });
});

async function extractDominantNonBackgroundColour(
  page: import("@playwright/test").Page
): Promise<string | null> {
  return page.evaluate(() => {
    const canvasElement = document.getElementById(
      "metronome-canvas"
    ) as HTMLCanvasElement;
    const renderingContext = canvasElement.getContext("2d");
    if (!renderingContext) return null;

    const imageData = renderingContext.getImageData(
      0,
      0,
      canvasElement.width,
      canvasElement.height
    );
    const pixelData = imageData.data;

    // Background is #1a1a2e (r=26, g=26, b=46)
    // Ring is #444466 (r=68, g=68, b=102)
    // Find the most common non-background, non-ring colour
    const colourCounts = new Map<string, number>();

    for (let i = 0; i < pixelData.length; i += 4) {
      const red = pixelData[i];
      const green = pixelData[i + 1];
      const blue = pixelData[i + 2];

      const isBackground =
        Math.abs(red - 26) < 10 &&
        Math.abs(green - 26) < 10 &&
        Math.abs(blue - 46) < 10;
      const isRing =
        Math.abs(red - 68) < 15 &&
        Math.abs(green - 68) < 15 &&
        Math.abs(blue - 102) < 15;

      if (!isBackground && !isRing) {
        const colourKey = `${Math.round(red / 10) * 10},${Math.round(green / 10) * 10},${Math.round(blue / 10) * 10}`;
        colourCounts.set(
          colourKey,
          (colourCounts.get(colourKey) || 0) + 1
        );
      }
    }

    let dominantColour: string | null = null;
    let maxCount = 0;
    for (const [colour, count] of colourCounts) {
      if (count > maxCount) {
        maxCount = count;
        dominantColour = colour;
      }
    }

    return dominantColour;
  });
}

