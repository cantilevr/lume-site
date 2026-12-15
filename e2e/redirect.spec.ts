import { expect, test } from "@playwright/test";

const choices = [
  { acceptLanguage: "en-GB,en;q=0.9", home: "/en/" },
  { acceptLanguage: "pt-PT,pt;q=0.9,en;q=0.8", home: "/pt/" },
  { acceptLanguage: "fr-FR", home: "/pt/" },
];

for (const { acceptLanguage, home } of choices) {
  test(`/ redirects to ${home} for ${acceptLanguage}`, async ({ request }) => {
    const response = await request.get("/", {
      headers: { "Accept-Language": acceptLanguage },
      maxRedirects: 0,
    });

    expect(response.status()).toBe(302);
    expect(response.headers()).toMatchObject({
      location: home,
      vary: "Accept-Language",
      "cache-control": "private, no-store",
    });
  });
}

test("/ opens the home in the browser's language", async ({ browser }) => {
  const context = await browser.newContext({ locale: "en-GB" });
  const page = await context.newPage();

  await page.goto("/");

  await expect(page).toHaveURL("/en/");
  await context.close();
});

for (const lang of ["pt", "en"]) {
  test(`/${lang} without its slash reaches /${lang}/`, async ({ page }) => {
    await page.goto(`/${lang}`);

    await expect(page).toHaveURL(`/${lang}/`);
  });
}
