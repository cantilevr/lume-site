import { expect, test } from "@playwright/test";
import { pages, texts } from "./site";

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

for (const { path } of texts) {
  test(`${path} shows the date it last changed`, async ({ page }) => {
    await page.goto(path);

    await expect(
      page.getByText(
        /^(Última atualização: \d{1,2} de \p{L}+ de|Last updated \d{1,2} \p{L}+) \d{4}$/u,
      ),
    ).toBeVisible();
  });

  test(`${path} says the Portuguese text prevails only in English`, async ({ page }) => {
    await page.goto(path);

    await expect(page.getByText("the Portuguese text prevails")).toHaveCount(
      path.startsWith("/en/") ? 1 : 0,
    );
  });
}

const footerTexts: Record<string, string[]> = {
  pt: [
    "Termos de serviço",
    "Política de privacidade",
    "Acordo de tratamento de dados",
    "Lista de serviços",
  ],
  en: ["Terms of service", "Privacy policy", "Data processing agreement", "List of services"],
};

for (const { path } of pages) {
  test(`${path}'s footer links the four texts in its language and the contact`, async ({
    page,
  }) => {
    await page.goto(path);
    const footer = page.getByRole("contentinfo");
    const lang = path.slice(1, 3);

    const links = footer.getByRole("navigation").getByRole("link");

    await expect(links).toHaveText(footerTexts[lang]);
    for (const [i, slug] of [
      "terms",
      "privacy",
      "data-processing-agreement",
      "services",
    ].entries()) {
      await expect(links.nth(i)).toHaveAttribute("href", `/${lang}/${slug}`);
    }
    await expect(footer.locator('a[href="mailto:privacidade@lumeserve.com"]')).toHaveCount(1);
  });
}
