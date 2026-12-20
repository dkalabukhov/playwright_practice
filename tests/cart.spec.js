import { test, expect } from '@playwright/test';

test.describe('cart', () => {
    test('added 2 items to cart', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');

        await page.getByPlaceholder(/username/i).fill('standard_user');
        await page.getByPlaceholder(/password/i).fill('secret_sauce');

        await page.getByRole('button', { name: /login/i }).click();

        await page.waitForURL('**/inventory.html');

        await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
        
        await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();

        await page.getByTestId('shopping-cart-link').click();

        await page.waitForURL('**/cart.html');

        await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
        await expect(page.getByText('Sauce Labs Bike Light')).toBeVisible();
    });
});