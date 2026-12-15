import { expect, test } from "@playwright/test";

const policies = [
  {
    path: "/pt/privacy",
    sections: [
      "Quem somos",
      "O que guardamos, e porquê",
      "Durante quanto tempo",
      "Quem os recebe",
      "O que fica no seu dispositivo",
      "Os seus direitos",
      "Alterações",
    ],
    services: "lista de serviços",
    agreement: "acordo de tratamento de dados",
    device: ["Nome", "Onde", "Durante quanto tempo", "Para quê"],
    place: "O lugar no catálogo",
  },
  {
    path: "/en/privacy",
    sections: [
      "Who we are",
      "What we hold, and why",
      "How long",
      "Who receives it",
      "What’s kept on your device",
      "Your rights",
      "Changes",
    ],
    services: "list of services",
    agreement: "data processing agreement",
    device: ["Name", "Where", "How long", "What for"],
    place: "The place in the catalogue",
  },
];

for (const { path, sections, services, agreement, device, place } of policies) {
  test(`${path} has each of its sections`, async ({ page }) => {
    await page.goto(path);

    await expect(page.getByRole("heading", { level: 2 })).toHaveText(sections);
  });

  test(`${path} gives the contact address and links the list of services`, async ({ page }) => {
    await page.goto(path);

    await expect(page.locator('main a[href="mailto:privacidade@lumeserve.com"]')).not.toHaveCount(
      0,
    );
    await page.getByRole("main").getByRole("link", { name: services }).click();
    await expect(page).toHaveURL(path.replace("privacy", "services"));
  });

  test(`${path} links the data processing agreement`, async ({ page }) => {
    await page.goto(path);

    await page.getByRole("main").getByRole("link", { name: agreement }).click();
    await expect(page).toHaveURL(path.replace("privacy", "data-processing-agreement"));
  });

  test(`${path} lists what's kept on the device`, async ({ page }) => {
    await page.goto(path);
    const table = page.getByRole("table").filter({ hasText: "lume_session" });

    await expect(table.getByRole("columnheader")).toHaveText(device);
    const names = table.getByRole("row").filter({ has: page.getByRole("cell") });
    await expect(names.locator("td:first-child")).toHaveText([
      "lume_session",
      "sidebar_state",
      "lume.lastAccount",
      "lume.language",
      "lume_lang",
      place,
    ]);
    await expect(names.filter({ hasText: "lume_session" })).toContainText("lumeserve.com");
    await expect(names.filter({ hasText: "lume_lang" })).toContainText(/6 (meses|months)/);
  });
}
