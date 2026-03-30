import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  //timeout: 5 * 1000,
  retries: 1,
  fullyParallel: false, // Set to false to run cases in sequence for easier debugging
  reporter: [
    ["line"],
    ["html"], // Generates an HTML report npx playwright show-report
    ["allure-playwright", { resultsDir: "allure-results" }],

    // For Allure reporting, ensure you have the allure-playwright package installed and configured
    //npm install -D allure-playwright
    //npx allure generate allure-results -o allure-report --clean
    //npx allure serve allure-results
  ],
  use: {
    video: 'on',
    // This ensures the video size matches a standard desktop screen
    viewport: { width: 1280, height: 720 },
    launchOptions: {
      slowMo: 1000,
    },

    trace: 'retain-on-failure',
    screenshot: 'on',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Webkit'] } },
  ],
});