import { defineConfig, devices } from "@playwright/test";

const PORT = 3191;

export default defineConfig({
  testDir: "tests",
  timeout: 60_000,
  use: { baseURL: process.env.BASE_URL ?? `http://localhost:${PORT}`, trace: "off" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: process.env.BASE_URL
    ? undefined
    : { command: `npx serve out -l ${PORT}`, port: PORT, reuseExistingServer: true },
});
