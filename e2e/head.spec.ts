import { expect, test } from "@playwright/test";

const heads = [
  {
    path: "/pt/",
    canonical: "https://lumeserve.com/pt/",
    alternates: {
      pt: "https://lumeserve.com/pt/",
      en: "https://lumeserve.com/en/",
      "x-default": "https://lumeserve.com/",
    },
  },
  {
    path: "/en/services",
    canonical: "https://lumeserve.com/en/services",
    alternates: {
      pt: "https://lumeserve.com/pt/services",
      en: "https://lumeserve.com/en/services",
      "x-default": "https://lumeserve.com/pt/services",
    },
  },
];

for (const { path, canonical, alternates } of heads) {
  test(`${path} names its canonical address and both languages`, async ({ page }) => {
    await page.goto(path);

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonical);
    for (const [hreflang, href] of Object.entries(alternates)) {
      await expect(page.locator(`link[rel="alternate"][hreflang="${hreflang}"]`)).toHaveAttribute(
        "href",
        href,
      );
    }
  });
}

test("robots.txt names the sitemap, which lists each page with its other language", async ({
  request,
}) => {
  expect(await (await request.get("/robots.txt")).text()).toContain(
    "Sitemap: https://lumeserve.com/sitemap-index.xml",
  );
  expect((await request.get("/sitemap-index.xml")).status()).toBe(200);
  const sitemap = await (await request.get("/sitemap-0.xml")).text();

  expect(sitemap).toContain(
    '<url><loc>https://lumeserve.com/pt/services</loc><xhtml:link rel="alternate" hreflang="en" href="https://lumeserve.com/en/services"/>',
  );
});
