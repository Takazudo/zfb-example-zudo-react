import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:4377";
export default defineConfig({
  testDir: "tests",
  workers: 1,
  timeout: 60000,
  use: {
    baseURL,
    launchOptions: {
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
    },
  },
  webServer: {
    command: "pnpm preview --host 127.0.0.1 --port 4377",
    url: baseURL,
  },
  projects: [390, 639, 640, 1440].map((width) => ({
    name: String(width),
    use: { viewport: { width, height: 900 } },
  })),
});
