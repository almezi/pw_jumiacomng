import { test, expect } from "@playwright/test";

test.describe("Homepage Tests", () => {
  test.beforeEach(async ({ page }) => {
    // Close any popup that appears
    page.on("popup", async (popup) => {
      await popup.close();
    });
    await page.goto("https://www.jumia.com.ng/");
  });
  test("homepage has correct title", { tag: "@homepage" }, async ({ page }) => {
    // Expect the title contains "Jumia Nigeria
    await expect(page).toHaveTitle(/Jumia Nigeria/);
  });
  test("Success subscribe to jumia newsletter", async ({ page }) => {
    await page.reload();
    //check if there are any pupups modal is shown and close it
    const closeButton = page.locator('xpath=//*[@id="jm"]/article/button');
    if (await closeButton.isVisible()) {
      await closeButton.click();
    }
    const closeBanner = page.locator('xpath=//*[@id="jm"]/div[3]/button');
    if (await closeBanner.isVisible()) {
      await closeBanner.click();
    }

    // Scroll to the newsletter subscription section
    await page.getByText("New to Jumia?").scrollIntoViewIfNeeded();
    // Fill in the email input field
    await page
      .locator('xpath=//*[@id="fi-nl-ft-email"]')
      .fill("test@example.com");
    await page.getByText("I agree to Jumia’s Privacy").click();
    await page.getByRole("button", { name: "Subscribe" }).click();
    await expect(page.getByText("Thank you for subscribing!")).toBeVisible();
  });
});