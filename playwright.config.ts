import { defineConfig } from "@playwright/test";

import * as dotenv from "dotenv";

dotenv.config(); // load .env variables

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  // 👉 Reports
  reporter: [["line"], ["html"]],

  use: {
    baseURL: "https://jsonplaceholder.typicode.com", // optional base URL for APIs
    trace: "on-first-retry", // optional, keeps trace if may failure
  },
});
