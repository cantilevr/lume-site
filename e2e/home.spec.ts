import { expect, test } from "@playwright/test";

const homes = [
  {
    path: "/pt/",
    lead: "Software para restaurantes e vendedores de vinho, a começar em Portugal.",
    cellar: "Cellar: o catálogo de um vendedor de vinhos, partilhado online com os compradores.",
    contact: "Fale connosco: privacidade@lumeserve.com",
    legal: "Informação legal",
    texts: [
      "Termos de serviço",
      "Política de privacidade",
      "Acordo de tratamento de dados",
      "Lista de serviços",
    ],
  },
  {
    path: "/en/",
    lead: "Software for restaurants and wine sellers, starting in Portugal.",
    cellar: "Cellar: a wine seller's catalogue, shared online with buyers.",
    contact: "Get in touch: privacidade@lumeserve.com",
    legal: "Legal",
    texts: ["Terms of service", "Privacy policy", "Data processing agreement", "List of services"],
  },
];

const slugs = ["terms", "privacy", "data-processing-agreement", "services"];

for (const { path, lead, cellar, contact, legal, texts } of homes) {
  test(`${path} says what lume is and how to reach it`, async ({ page }) => {
    await page.goto(path);
    const main = page.getByRole("main");

    await expect(page).toHaveTitle("lume");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", lead);
    await expect(main.getByRole("heading", { level: 1 })).toHaveText("lume");
    await expect(main.getByText(lead)).toBeVisible();
    await expect(main.getByText(cellar)).toBeVisible();
    await expect(main.getByText(contact)).toBeVisible();
    await expect(main.getByRole("link", { name: "privacidade@lumeserve.com" })).toHaveAttribute(
      "href",
      "mailto:privacidade@lumeserve.com",
    );
  });

  test(`${path} links the four texts in its language`, async ({ page }) => {
    await page.goto(path);
    const list = page.getByRole("main").getByRole("list");

    await expect(page.getByRole("heading", { level: 2 })).toHaveText(legal);
    await expect(list.getByRole("link")).toHaveText(texts);
    for (const [i, slug] of slugs.entries()) {
      await expect(list.getByRole("link").nth(i)).toHaveAttribute("href", `${path}${slug}`);
    }
  });
}
