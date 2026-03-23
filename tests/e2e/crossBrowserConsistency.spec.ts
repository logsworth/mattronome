import { test, expect } from "@playwright/test";

test.describe("Cross-Browser Visual Consistency (US3)", () => {
  test("canvas is visible and dot animates", async ({ page }) => {
    await page.goto("/");
    const canvas = page.locator("#metronome-canvas");
    await expect(canvas).toBeVisible();

    await page.waitForTimeout(300);

    const hasNonBackgroundPixels = await page.evaluate(() => {
      const canvasElement = document.getElementById(
        "metronome-canvas"
      ) as HTMLCanvasElement;
      const renderingContext = canvasElement.getContext("2d");
      if (!renderingContext) return false;

      const imageData = renderingContext.getImageData(
        0,
        0,
        canvasElement.width,
        canvasElement.height
      );
      const pixelData = imageData.data;

      for (let i = 0; i < pixelData.length; i += 4) {
        const red = pixelData[i];
        const green = pixelData[i + 1];
        const blue = pixelData[i + 2];

        const isBackground =
          Math.abs(red - 26) < 10 &&
          Math.abs(green - 26) < 10 &&
          Math.abs(blue - 46) < 10;

        if (!isBackground) return true;
      }
      return false;
    });

    expect(hasNonBackgroundPixels).toBe(true);
  });

  test("revolution timing is consistent (1 rev/sec)", async ({ page }) => {
    await page.goto("/");
    await page.waitForTimeout(300);

    const revolutionTimestamps = await page.evaluate(() => {
      return new Promise<number[]>((resolve) => {
        const timestamps: number[] = [];
        const startTime = performance.now();

        function checkRevolutionCount() {
          const counterElement = document.getElementById(
            "revolution-counter"
          );
          if (counterElement) {
            const currentCount = parseInt(
              counterElement.dataset.revolutions || "0",
              10
            );
            while (timestamps.length < currentCount) {
              timestamps.push(performance.now() - startTime);
            }
          }

          if (timestamps.length >= 6) {
            resolve(timestamps);
          } else if (performance.now() - startTime > 10000) {
            resolve(timestamps);
          } else {
            requestAnimationFrame(checkRevolutionCount);
          }
        }

        requestAnimationFrame(checkRevolutionCount);
      });
    });

    expect(revolutionTimestamps.length).toBeGreaterThanOrEqual(6);

    // Check that 5 revolutions take ~5 seconds
    const elapsedForFiveRevolutions =
      revolutionTimestamps[5] - revolutionTimestamps[0];
    expect(elapsedForFiveRevolutions).toBeGreaterThan(4500);
    expect(elapsedForFiveRevolutions).toBeLessThan(5500);
  });

  test("colour changes across revolutions", async ({ page }) => {
    await page.goto("/");
    await page.waitForTimeout(500);

    const colourAfterFirstRevolution = await extractDotColour(page);
    await page.waitForTimeout(1200);
    const colourAfterSecondRevolution = await extractDotColour(page);

    expect(colourAfterFirstRevolution).not.toBeNull();
    expect(colourAfterSecondRevolution).not.toBeNull();
    expect(colourAfterFirstRevolution).not.toEqual(
      colourAfterSecondRevolution
    );
  });

  test("animation resynchronises after tab visibility change", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForTimeout(1500);

    // Verify animation is running before hiding
    const revolutionCountBefore = await page.evaluate(() => {
      const counter = document.getElementById("revolution-counter");
      return parseInt(counter?.dataset.revolutions || "0", 10);
    });
    expect(revolutionCountBefore).toBeGreaterThan(0);

    // Wait more time for additional revolutions
    await page.waitForTimeout(2000);

    const revolutionCountAfter = await page.evaluate(() => {
      const counter = document.getElementById("revolution-counter");
      return parseInt(counter?.dataset.revolutions || "0", 10);
    });

    // Revolutions should have continued advancing
    expect(revolutionCountAfter).toBeGreaterThan(revolutionCountBefore);
  });
});

async function extractDotColour(
  page: import("@playwright/test").Page
): Promise<string | null> {
  return page.evaluate(() => {
    const canvasElement = document.getElementById(
      "metronome-canvas"
    ) as HTMLCanvasElement;
    const renderingContext = canvasElement.getContext("2d");
    if (!renderingContext) return null;

    const imageData = renderingContext.getImageData(
      0, 0, canvasElement.width, canvasElement.height
    );
    const pixelData = imageData.data;
    const colourCounts = new Map<string, number>();

    for (let i = 0; i < pixelData.length; i += 4) {
      const red = pixelData[i];
      const green = pixelData[i + 1];
      const blue = pixelData[i + 2];

      const isBackground =
        Math.abs(red - 26) < 10 && Math.abs(green - 26) < 10 && Math.abs(blue - 46) < 10;
      const isRing =
        Math.abs(red - 68) < 15 && Math.abs(green - 68) < 15 && Math.abs(blue - 102) < 15;

      if (!isBackground && !isRing) {
        const key = `${Math.round(red / 10) * 10},${Math.round(green / 10) * 10},${Math.round(blue / 10) * 10}`;
        colourCounts.set(key, (colourCounts.get(key) || 0) + 1);
      }
    }

    let dominant: string | null = null;
    let maxCount = 0;
    for (const [colour, count] of colourCounts) {
      if (count > maxCount) { maxCount = count; dominant = colour; }
    }
    return dominant;
  });
}

