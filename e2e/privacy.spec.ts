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
    device: ["Nome", "Onde", "Durante quanto tempo", "Para quê"],
    place: "O lugar no catálogo",
    lastUpdated: "Última atualização: 15 de dezembro de 2026",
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
    device: ["Name", "Where", "How long", "What for"],
    place: "The place in the catalogue",
    lastUpdated: "Last updated 15 December 2026",
  },
];

for (const { path, sections, services, device, place, lastUpdated } of policies) {
  test(`${path} has each of its sections`, async ({ page }) => {
    await page.goto(path);

    await expect(page.getByRole("heading", { level: 2 })).toHaveText(sections);
  });

  test(`${path} gives the contact address and links the list of services`, async ({ page }) => {
    await page.goto(path);

    await expect(page.locator('main a[href="mailto:privacidade@lumeserve.com"]')).not.toHaveCount(
      0,
    );
    await page.getByRole("link", { name: services }).click();
    await expect(page).toHaveURL(path.replace("privacy", "services"));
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

  test(`${path} shows the date it last changed`, async ({ page }) => {
    await page.goto(path);

    await expect(page.getByText(lastUpdated)).toBeVisible();
  });
}

test("/en/privacy says the Portuguese text prevails; /pt/privacy doesn't", async ({ page }) => {
  await page.goto("/en/privacy");
  await expect(page.getByText("the Portuguese text prevails")).toBeVisible();

  await page.goto("/pt/privacy");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Política de privacidade");
  await expect(page.getByText(/prevalece|prevails/)).toHaveCount(0);
});
