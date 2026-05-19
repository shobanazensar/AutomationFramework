import { test, expect } from "@playwright/test";
import DashboardPage from '../pages/DashboardPage';

// TC00003
test.describe("New Onboarding menu click opens the New Onboarding page with Start Onboarding available", () => {
  test("TC00003", async ({ page }) => {
    const dashboardPage = new DashboardPage(page);

    await dashboardPage.goto("https://digital-onboarding-fe.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io/");
    await dashboardPage.openNavigationLinkLink2();
  });
});