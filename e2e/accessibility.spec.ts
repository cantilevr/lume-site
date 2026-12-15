import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { pages } from "./site";

// The homes are a placeholder until the home page task, which brings their check.
const texts = pages.filter(({ path }) => path !== "/pt/" && path !== "/en/");

const viewports = [
  { name: "a phone", width: 375, height: 800 },
  { name: "a desktop", width: 1280, height: 800 },
];

for (const { path } of texts) {
  for (const { name, ...size } of viewports) {
    test(`${path} has no axe violations on ${name}`, async ({ page }) => {
      await page.setViewportSize(size);
      await page.goto(path);

      const { violations } = await new AxeBuilder({ page }).analyze();

      expect(violations).toEqual([]);
    });
  }
}
