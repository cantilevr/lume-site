import { defineConfig, devices } from "@playwright/test";

const url = "http://localhost:8788";

export default defineConfig({
  testDir: "e2e",
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  use: { baseURL: url },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
  webServer: {
    command: "pnpm preview --port 8788",
    url: `${url}/pt/`,
    reuseExistingServer: !process.env.CI,
  },
});
