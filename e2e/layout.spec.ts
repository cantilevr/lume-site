import { expect, test } from "@playwright/test";

const widths = [
  { width: 767, padding: "24px 16px" },
  { width: 768, padding: "40px 32px" },
];

for (const { width, padding } of widths) {
  test(`at ${width}px the column's padding is ${padding}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/en/");

    await expect(page.locator("main")).toHaveCSS("padding", padding);
  });
}
