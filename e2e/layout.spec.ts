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

test("on a phone, a table scrolls sideways within itself and the page never does", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/en/services");
  const box = page.getByRole("table").locator("..");

  await expect(box).toHaveCSS("overflow-x", "auto");
  await expect(box).toHaveAttribute("tabindex", "0");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
});
test("on a desktop, a table fills the column", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/en/services");
  const table = page.getByRole("table");
  const box = table.locator("..");

  expect((await table.boundingBox())?.width).toBeCloseTo(
    await box.evaluate((el) => el.clientWidth),
    0,
  );
});
