import { test, expect } from "@playwright/test";
import DashboardPage from '../pages/DashboardPage';

test.describe("Accepting terms and entering nominee details advances from onboarding declarations step", () => {
  test("TC00028", async ({ page }) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.goto("https://digital-onboarding-fe.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io/");
    await dashboardPage.openNavigationLinkLink2();
    await expect(page.locator("terms and privacy policy acceptance control")).toBeVisible();
    await dashboardPage.enterFormField("Jane Sample");
    await dashboardPage.enterFormField("Spouse");
    await expect(page.locator("declarations step")).toBeVisible();
  });
});