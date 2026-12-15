import { expect, test } from "@playwright/test";
import { pages as sitePages } from "./site";

const pages = sitePages.map(({ path }) => path);

const securityHeaders = {
  "content-security-policy":
    "default-src 'none'; style-src 'self'; img-src 'self'; font-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
  "referrer-policy": "strict-origin-when-cross-origin",
  "x-content-type-options": "nosniff",
  "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=()",
};

for (const path of [...pages, "/an-unknown-address"]) {
  test(`${path} carries the security headers`, async ({ request }) => {
    const response = await request.get(path);

    expect(response.headers()).toMatchObject(securityHeaders);
  });
}

type ViolationWindow = Window & { violations: string[] };

for (const path of [...pages, "/an-unknown-address"]) {
  test(`${path} loads with no CSP violation`, async ({ page }) => {
    await page.addInitScript(() => {
      const violations: string[] = [];
      (window as unknown as ViolationWindow).violations = violations;
      document.addEventListener("securitypolicyviolation", (event) => {
        violations.push(`${event.effectiveDirective} ${event.blockedURI}`);
      });
    });

    await page.goto(path);

    await expect(page.locator("body")).toHaveCSS("font-family", /Geist/);
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    expect(await page.evaluate(() => (window as unknown as ViolationWindow).violations)).toEqual(
      [],
    );
  });
}
