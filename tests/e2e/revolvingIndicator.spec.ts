import { test, expect } from "@playwright/test";

test.describe("Revolving Indicator (US1)", () => {
  test("canvas element is visible on page load", async ({ page }) => {
    await page.goto("/");
    const canvas = page.locator("#metronome-canvas");
    await expect(canvas).toBeVisible();
  });

  test("dot is animating on the canvas", async ({ page }) => {
    await page.goto("/");
    const canvas = page.locator("#metronome-canvas");
    await expect(canvas).toBeVisible();

    // Wait for animation to start, then capture two frames and
    // verify pixel data changes (dot is moving)
    await page.waitForTimeout(200);

    const firstSnapshot = await page.evaluate(() => {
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
      // Sample every 100th pixel across the entire canvas to detect dot movement
      const sampledPixels: number[] = [];
      for (let i = 0; i < imageData.data.length; i += 400) {
        sampledPixels.push(
          imageData.data[i],
          imageData.data[i + 1],
          imageData.data[i + 2]
        );
      }
      return sampledPixels;
    });

    await page.waitForTimeout(600);

    const secondSnapshot = await page.evaluate(() => {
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
      const sampledPixels: number[] = [];
      for (let i = 0; i < imageData.data.length; i += 400) {
        sampledPixels.push(
          imageData.data[i],
          imageData.data[i + 1],
          imageData.data[i + 2]
        );
      }
      return sampledPixels;
    });

    expect(firstSnapshot).not.toBeNull();
    expect(secondSnapshot).not.toBeNull();

    // At least some pixels should differ between frames (dot moved)
    const hasPixelDifference = firstSnapshot!.some(
      (pixelValue, index) => pixelValue !== secondSnapshot![index]
    );
    expect(hasPixelDifference).toBe(true);
  });

  test("10 revolutions complete within 10 seconds (±500ms)", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForTimeout(300);

    // Track revolution completions via the exposed revolution counter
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

          if (timestamps.length >= 11) {
            resolve(timestamps);
          } else if (performance.now() - startTime > 15000) {
            resolve(timestamps);
          } else {
            requestAnimationFrame(checkRevolutionCount);
          }
        }

        requestAnimationFrame(checkRevolutionCount);
      });
    });

    expect(revolutionTimestamps.length).toBeGreaterThanOrEqual(11);

    // Time between 1st and 11th revolution should be ~10 seconds
    const elapsedForTenRevolutions =
      revolutionTimestamps[10] - revolutionTimestamps[0];
    expect(elapsedForTenRevolutions).toBeGreaterThan(9500);
    expect(elapsedForTenRevolutions).toBeLessThan(10500);
  });
});

