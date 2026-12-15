import { expect, test } from "@playwright/test";
import { pages } from "./site";

for (const { path, lang } of pages) {
  test(`${path} opens in its language`, async ({ page }) => {
    const response = await page.goto(path);

    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
  });

  test(`every link on ${path} reaches a page that answers 200`, async ({ page, request }) => {
    await page.goto(path);
    const hrefs = await page
      .locator("a[href]")
      .evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).href));

    expect(hrefs.length).toBeGreaterThan(0);
    for (const href of hrefs) {
      if (href.startsWith("mailto:")) continue;
      expect((await request.get(href)).status(), href).toBe(200);
    }
  });

  test(`${path}'s language link reaches the same page in the other language`, async ({ page }) => {
    await page.goto(path);
    const other = path.startsWith("/pt/") ? "en" : "pt";

    await page
      .getByRole("navigation", { name: /^(Idioma|Language)$/ })
      .getByRole("link")
      .click();

    await expect(page).toHaveURL(path.replace(/^\/(pt|en)\//, `/${other}/`));
  });
}
