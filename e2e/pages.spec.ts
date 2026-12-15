import { expect, test } from "@playwright/test";

const pages = [
  { path: "/pt/", lang: "pt-PT" },
  { path: "/en/", lang: "en-GB" },
];

for (const { path, lang } of pages) {
  test(`${path} opens in its language`, async ({ page }) => {
    const response = await page.goto(path);

    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
  });
}
