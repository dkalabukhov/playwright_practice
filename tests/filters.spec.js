import { test, expect } from '@playwright/test';

test.describe('filters', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');

        await page.getByPlaceholder(/username/i).fill('standard_user');
        await page.getByPlaceholder(/password/i).fill('secret_sauce');

        await page.getByRole('button', { name: /login/i }).click();

        await page.waitForURL('**/inventory.html');
    });

    test('filter by name Z to A', async ({ page }) => {
        await page.getByTestId('product-sort-container').selectOption('Name (Z to A)');
        await expect(page.getByTestId('inventory-item-name').first()).toHaveText('Test.allTheThings() T-Shirt (Red)');
        await expect(page.getByTestId('inventory-item-name').last()).toHaveText('Sauce Labs Backpack');
    });

    test('filter by name A to Z', async ({ page }) => {
        await page.getByTestId('product-sort-container').selectOption('Name (A to Z)');
        await expect(page.getByTestId('inventory-item-name').first()).toHaveText('Sauce Labs Backpack');
        await expect(page.getByTestId('inventory-item-name').last()).toHaveText('Test.allTheThings() T-Shirt (Red)');
    });

    test('filter by price low to high', async ({ page }) => {
        await page.getByTestId('product-sort-container').selectOption('Price (low to high)');
        await expect(page.getByTestId('inventory-item-name').first()).toHaveText('Sauce Labs Onesie');
        await expect(page.getByTestId('inventory-item-name').last()).toHaveText('Sauce Labs Fleece Jacket');
    });

    test('filter by price high to low', async ({ page }) => {
        await page.getByTestId('product-sort-container').selectOption('Price (high to low)');
        await expect(page.getByTestId('inventory-item-name').first()).toHaveText('Sauce Labs Fleece Jacket');
        await expect(page.getByTestId('inventory-item-name').last()).toHaveText('Sauce Labs Onesie');
    });
});


