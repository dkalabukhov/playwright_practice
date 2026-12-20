import { test, expect } from '@playwright/test';

test.describe('authorization', () => {
    test('standardUser', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');

        await page.getByPlaceholder(/username/i).fill('standard_user');
        await page.getByPlaceholder(/password/i).fill('secret_sauce');

        await page.getByRole('button', { name: /login/i }).click();

        await page.waitForURL('**/inventory.html');

        await expect(page.getByTestId('title')).toHaveText(/products/i);
    });
    test('lockedOutUser', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');

        await page.getByPlaceholder(/username/i).fill('locked_out_user');
        await page.getByPlaceholder(/password/i).fill('secret_sauce');

        await page.getByRole('button', { name: /login/i }).click();

        await expect(page.getByTestId('error')).toHaveText('Epic sadface: Sorry, this user has been locked out.')
    });
    test('problem_user', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');

        await page.getByPlaceholder(/username/i).fill('problem_user');
        await page.getByPlaceholder(/password/i).fill('secret_sauce');

        await page.getByRole('button', { name: /login/i }).click();

        await page.waitForURL('**/inventory.html');

        await expect(page.getByTestId('title')).toHaveText(/products/i);
    });
    test('performance_glitch_user', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');

        await page.getByPlaceholder(/username/i).fill('performance_glitch_user');
        await page.getByPlaceholder(/password/i).fill('secret_sauce');

        await page.getByRole('button', { name: /login/i }).click();

        await page.waitForURL('**/inventory.html');

        await expect(page.getByTestId('title')).toBeVisible({ timeout: 15_000});
    });
    test('error_user', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');

        await page.getByPlaceholder(/username/i).fill('error_user');
        await page.getByPlaceholder(/password/i).fill('secret_sauce');

        await page.getByRole('button', { name: /login/i }).click();

        await page.waitForURL('**/inventory.html');

        await expect(page.getByTestId('title')).toHaveText(/products/i);
    });
    test('visual_user', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');

        await page.getByPlaceholder(/username/i).fill('visual_user');
        await page.getByPlaceholder(/password/i).fill('secret_sauce');

        await page.getByRole('button', { name: /login/i }).click();

        await page.waitForURL('**/inventory.html');

        await expect(page.getByTestId('title')).toHaveText(/products/i);
    });
})