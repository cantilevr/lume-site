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
    held: ["Dados", "De quem", "Para quê", "Base legal"],
    contract: /^A execução do contrato$/,
    interest: /^O nosso interesse legítimo/,
    kept: ["Dados", "Guardados"],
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
    held: ["Data", "Whose", "What for", "Legal basis"],
    contract: /^Performing the contract$/,
    interest: /^Our legitimate interest/,
    kept: ["Data", "Kept"],
  },
];

for (const {
  path,
  sections,
  services,
  agreement,
  device,
  place,
  held,
  contract,
  interest,
  kept,
} of policies) {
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
      "lume_cart",
      place,
    ]);
    await expect(names.filter({ hasText: "lume_session" })).toContainText("lumeserve.com");
    await expect(names.filter({ hasText: "lume_lang" })).toContainText(/6 (meses|months)/);
    await expect(names.filter({ hasText: "lume_cart" })).toContainText(/30 (dias|days)/);
  });

  test(`${path} gives each kind of data it holds its legal basis`, async ({ page }) => {
    await page.goto(path);
    const table = page
      .getByRole("table")
      .filter({ has: page.getByRole("columnheader", { name: held[3] }) });

    await expect(table.getByRole("columnheader")).toHaveText(held);
    const rows = table.getByRole("row").filter({ has: page.getByRole("cell") });
    // Account, business, public page's IP, mail to us, agents, the API's counted IP.
    await expect(rows.locator("td:last-child")).toHaveText([
      contract,
      contract,
      interest,
      interest,
      contract,
      interest,
    ]);
  });

  test(`${path} says how long each kind of data is kept`, async ({ page }) => {
    await page.goto(path);
    const table = page
      .getByRole("table")
      .filter({ has: page.getByRole("columnheader", { name: kept[1], exact: true }) });

    await expect(table.getByRole("columnheader")).toHaveText(kept);
    // Account, sessions, sign-in links, agents, their tokens, their requests, counted IPs, mail, backups.
    await expect(table.getByRole("row").filter({ has: page.getByRole("cell") })).toHaveCount(9);
  });
}
