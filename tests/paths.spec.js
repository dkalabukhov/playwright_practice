import { test, expect } from '@playwright/test';

test.describe('paths', () => {
    test('/cart.html', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/cart.html');

        await expect(page.getByTestId('error')).toHaveText('Epic sadface: You can only access \'/cart.html\' when you are logged in.')
    });

    test('/inventory.html', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/inventory.html');

        await expect(page.getByTestId('error')).toHaveText('Epic sadface: You can only access \'/inventory.html\' when you are logged in.')
    });
});