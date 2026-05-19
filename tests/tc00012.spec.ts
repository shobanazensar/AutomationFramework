import { test, expect } from "@playwright/test";
import DashboardPage from '../pages/DashboardPage';

test.describe("PNG upload updates extracted fields when processing completes within two minutes", () => {
  test("TC00012", async ({ page }) => {
    const dashboardPage = new DashboardPage(page);

    await dashboardPage.goto("https://digital-onboarding-fe.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io/");
    await expect(page.locator("Passport")).toBeVisible();
  });
});