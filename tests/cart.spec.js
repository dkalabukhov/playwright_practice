import { test, expect } from '@playwright/test';

test.describe('cart', () => {
    test('adding and removing items', async ({ page }) => {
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

        await page.getByTestId('remove-sauce-labs-backpack').click();
        await expect(page.getByText('Sauce Labs Backpack')).not.toBeVisible();

        await page.getByTestId('remove-sauce-labs-bike-light').click();
        await expect(page.getByText('Sauce Labs Bike Light')).not.toBeVisible();
    });

    test('checkout', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');

        await page.getByPlaceholder(/username/i).fill('standard_user');
        await page.getByPlaceholder(/password/i).fill('secret_sauce');

        await page.getByRole('button', { name: /login/i }).click();

        await page.waitForURL('**/inventory.html');

        await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
        
        await page.getByTestId('add-to-cart-sauce-labs-bike-light').click();

        await page.getByTestId('shopping-cart-link').click();

        await page.waitForURL('**/cart.html');

        await page.getByTestId('checkout').click();
        
        await page.waitForURL('**/checkout-step-one.html');

        await page.getByTestId('firstName').fill('John');
        await page.getByTestId('lastName').fill('Doe');
        await page.getByTestId('postalCode').fill('54950');

        await page.getByTestId('continue').click();

        await page.waitForURL('**/checkout-step-two.html');

        await expect(page.getByTestId('title')).toHaveText('Checkout: Overview');
        await expect(page.getByTestId('subtotal-label')).toHaveText('Item total: $39.98');
        
        await page.getByTestId('finish').click();

        await page.waitForURL('**/checkout-complete.html');
        await expect(page.getByTestId('title')).toHaveText('Checkout: Complete!');
    });
});