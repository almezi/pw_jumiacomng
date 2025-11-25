import {expect, test} from "@playwright/test";

test.describe('search', () => {
    test.beforeEach(async ({page}) => {
        await page.goto("https://www.jumia.com.ng/");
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
    })
    test('should search for a product', async ({page}) => {
        await page.getByPlaceholder('Search products, brands and categories').fill('indonesia');
        await page.getByRole('button', {name: 'Search'}).click();
        await page.waitForURL('https://www.jumia.com.ng/catalog/?q=indonesia');
        const productCards = page.locator('.info > h3');
        const specificProduct = productCards.filter({ hasText: 'indonesia' });
        await expect(specificProduct.first()).toBeVisible();
    })
    // test('should search for a product by its category', async ({page}) => {
    //     await page.getByPlaceholder('Search products, brands and categories').fill('indonesia');
    //     await page.getByRole('button', {name: 'Search'}).click();
    //     await page.waitForURL('https://www.jumia.com.ng/catalog/?q=indonesia');
    // })
})