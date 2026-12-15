import { expect, test } from "@playwright/test";

const lists = [
  {
    path: "/pt/services",
    head: ["Serviço", "Recebe", "Onde"],
    places: [
      "Alemanha (Nuremberga)",
      "Global; o R2 na sua jurisdição da UE",
      /^Estados Unidos/,
      "UE",
      "UE",
      "Global",
    ],
  },
  {
    path: "/en/services",
    head: ["Service", "Receives", "Where"],
    places: [
      "Germany (Nuremberg)",
      "Global; R2 in its EU jurisdiction",
      /^United States/,
      "EU",
      "EU",
      "Global",
    ],
  },
];

const services = ["Hetzner", "Cloudflare", "Resend", "Grafana Cloud", "Sentry", "Google"];

for (const { path, head, places } of lists) {
  test(`${path} lists each service, what it receives and where`, async ({ page }) => {
    await page.goto(path);
    const table = page.getByRole("table");

    await expect(table.getByRole("columnheader")).toHaveText(head);
    const rows = table.getByRole("row").filter({ has: page.getByRole("cell") });
    await expect(rows).toHaveCount(services.length);
    for (const [i, service] of services.entries()) {
      const cells = rows.nth(i).getByRole("cell");
      await expect(cells.nth(0)).toHaveText(service);
      await expect(cells.nth(1)).not.toBeEmpty();
      await expect(cells.nth(2)).toHaveText(places[i]);
    }
  });
}

test("/en/services says the Portuguese text prevails; /pt/services doesn't", async ({ page }) => {
  await page.goto("/en/services");
  await expect(page.getByText("the Portuguese text prevails")).toBeVisible();

  await page.goto("/pt/services");
  await expect(page.getByText("Última atualização: 15 de dezembro de 2026")).toBeVisible();
  await expect(page.getByText(/prevalece|prevails/)).toHaveCount(0);
});
