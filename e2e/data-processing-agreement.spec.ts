import { expect, test } from "@playwright/test";

const agreements = [
  {
    path: "/pt/data-processing-agreement",
    sections: [
      "As partes",
      "O que tratamos",
      "Confidencialidade e segurança",
      "Outros serviços",
      "Violações de dados",
      "Ajudar o cliente",
      "Quando o cliente sai",
      "Auditorias",
    ],
    services: "lista de serviços",
  },
  {
    path: "/en/data-processing-agreement",
    sections: [
      "The parties",
      "What we process",
      "Confidentiality and security",
      "Other services",
      "Breaches",
      "Helping the customer",
      "When the customer leaves",
      "Audits",
    ],
    services: "list of services",
  },
];

for (const { path, sections, services } of agreements) {
  test(`${path} has each of its sections`, async ({ page }) => {
    await page.goto(path);

    await expect(page.getByRole("heading", { level: 2 })).toHaveText(sections);
  });

  test(`${path} links the list of services`, async ({ page }) => {
    await page.goto(path);

    await page.getByRole("main").getByRole("link", { name: services }).click();
    await expect(page).toHaveURL(path.replace("data-processing-agreement", "services"));
  });
}
