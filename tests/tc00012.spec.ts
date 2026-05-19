import { test, expect } from "@playwright/test";
import DashboardPage from "../pages/DashboardPage";

test.describe("PNG upload updates extracted fields when processing completes within two minutes", () => {
  test("TC00012", async ({ page }) => {
    const dashboardPage = new DashboardPage(page);

    await dashboardPage.goto();
    await dashboardPage.openNavigationLinkLink2("Passport");
    await dashboardPage.clickSubmitButtonButton5Button("passport_valid_test.png");
    await expect(page.locator("processing complete within 2 minutes")).toBeVisible();
  });
});