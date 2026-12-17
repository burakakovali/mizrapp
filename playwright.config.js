// Otomatik kontrol ayarları: siteyi bilgisayarda açar, sanal telefonda ve masaüstünde dener.
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "testler",
  timeout: 120_000,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: "http://localhost:8123",
    serviceWorkers: "block",
    trace: "off",
  },
  projects: [
    { name: "telefon", use: { ...devices["Pixel 7"] } },
    { name: "masaustu", use: { ...devices["Desktop Chrome"] } },
  ],
  webServer: {
    command: "python3 -m http.server 8123",
    url: "http://localhost:8123/index.html",
    reuseExistingServer: !process.env.CI,
    stdout: "ignore",
    stderr: "ignore",
  },
});
