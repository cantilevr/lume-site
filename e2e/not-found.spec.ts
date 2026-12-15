import { expect, test } from "@playwright/test";

for (const path of ["/an-unknown-address", "/pt/an-unknown-text", "/en/an-unknown-text"]) {
  test(`${path} answers 404 in both languages`, async ({ page }) => {
    const response = await page.goto(path);

    expect(response?.status()).toBe(404);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText([
      "Página não encontrada",
      "Page not found",
    ]);
    await expect(page.getByRole("link", { name: "Ir para o início" })).toHaveAttribute(
      "href",
      "/pt/",
    );
    await expect(page.getByRole("link", { name: "Go to lume's home" })).toHaveAttribute(
      "href",
      "/en/",
    );
  });
}

test("the not-found page's blocks each carry their language", async ({ page }) => {
  await page.goto("/an-unknown-address");

  await expect(page.locator("html")).toHaveAttribute("lang", "pt-PT");
  await expect(page.locator('main [lang="en-GB"]')).toContainText("Page not found");
});
