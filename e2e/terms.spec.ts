import { expect, test } from "@playwright/test";

const terms = [
  {
    path: "/pt/terms",
    sections: [
      "Quem somos",
      "Quem pode usar o lume",
      "O que fornecemos",
      "As obrigações do cliente",
      "Os agentes do cliente",
      "Dados pessoais",
      "Responsabilidade",
      "Fim do contrato",
      "Alterações",
      "Lei aplicável",
    ],
    provide: "O que fornecemos",
    responsible:
      "O cliente é responsável pelo que o seu agente lê e faz no lume, e pelo fornecedor de IA a quem o envia.",
    agreement: "acordo de tratamento de dados",
    privacy: "política de privacidade",
  },
  {
    path: "/en/terms",
    sections: [
      "Who we are",
      "Who may use lume",
      "What we provide",
      "The customer’s obligations",
      "The customer’s agents",
      "Personal data",
      "Liability",
      "Ending the contract",
      "Changes",
      "The law that applies",
    ],
    provide: "What we provide",
    responsible:
      "The customer is responsible for what their agent reads and does in lume, and for the AI provider it sends that to.",
    agreement: "data processing agreement",
    privacy: "privacy policy",
  },
];

for (const { path, sections, provide, responsible, agreement, privacy } of terms) {
  test(`${path} has each of its sections`, async ({ page }) => {
    await page.goto(path);

    await expect(page.getByRole("heading", { level: 2 })).toHaveText(sections);
  });

  test(`${path} names the address agents work through`, async ({ page }) => {
    await page.goto(path);

    const heading = page.getByRole("heading", { level: 2, name: provide });
    await expect(heading.locator("xpath=following-sibling::p[1]")).toContainText(
      "api.lumeserve.com/mcp",
    );
  });

  test(`${path} makes the customer responsible for their agent`, async ({ page }) => {
    await page.goto(path);

    await expect(page.getByRole("main")).toContainText(responsible);
  });

  test(`${path} gives the contact address`, async ({ page }) => {
    await page.goto(path);

    await expect(page.locator('main a[href="mailto:privacidade@lumeserve.com"]')).not.toHaveCount(
      0,
    );
  });

  test(`${path} links the data processing agreement`, async ({ page }) => {
    await page.goto(path);

    await page.getByRole("main").getByRole("link", { name: agreement }).click();
    await expect(page).toHaveURL(path.replace("terms", "data-processing-agreement"));
  });

  test(`${path} links the privacy policy`, async ({ page }) => {
    await page.goto(path);

    await page.getByRole("main").getByRole("link", { name: privacy }).click();
    await expect(page).toHaveURL(path.replace("terms", "privacy"));
  });
}
