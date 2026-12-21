import { USERS } from './config/users.confing';
import { test, expect } from '@playwright/test';

test.describe('authorization', () => {
    test('standardUser', async ({ page }) => {
        await page.goto('/');

        await page.getByPlaceholder(/username/i).fill(USERS.standard.username);
        await page.getByPlaceholder(/password/i).fill(USERS.standard.password);

        await page.getByRole('button', { name: /login/i }).click();

        await page.waitForURL('**/inventory.html');

        await expect(page.getByTestId('title')).toHaveText(/products/i);
    });
    test('lockedOutUser', async ({ page }) => {
        await page.goto('/');

        await page.getByPlaceholder(/username/i).fill(USERS.lockedOut.username);
        await page.getByPlaceholder(/password/i).fill(USERS.lockedOut.password);

        await page.getByRole('button', { name: /login/i }).click();

        await expect(page.getByTestId('error')).toHaveText('Epic sadface: Sorry, this user has been locked out.')
    });
    test('problem_user', async ({ page }) => {
        await page.goto('/');

        await page.getByPlaceholder(/username/i).fill(USERS.problem.username);
        await page.getByPlaceholder(/password/i).fill(USERS.problem.password);

        await page.getByRole('button', { name: /login/i }).click();

        await page.waitForURL('**/inventory.html');

        await expect(page.getByTestId('title')).toHaveText(/products/i);
    });
    test('performance_glitch_user', async ({ page }) => {
        await page.goto('/');

        await page.getByPlaceholder(/username/i).fill(USERS.performanceGlitch.username);
        await page.getByPlaceholder(/password/i).fill(USERS.performanceGlitch.password);

        await page.getByRole('button', { name: /login/i }).click();

        await page.waitForURL('**/inventory.html');

        await expect(page.getByTestId('title')).toBeVisible({ timeout: 15_000});
    });
    test('error_user', async ({ page }) => {
        await page.goto('/');

        await page.getByPlaceholder(/username/i).fill(USERS.error.username);
        await page.getByPlaceholder(/password/i).fill(USERS.error.password);

        await page.getByRole('button', { name: /login/i }).click();

        await page.waitForURL('**/inventory.html');

        await expect(page.getByTestId('title')).toHaveText(/products/i);
    });
    test('visual_user', async ({ page }) => {
        await page.goto('/');

        await page.getByPlaceholder(/username/i).fill(USERS.visual.username);
        await page.getByPlaceholder(/password/i).fill(USERS.visual.password);

        await page.getByRole('button', { name: /login/i }).click();

        await page.waitForURL('**/inventory.html');

        await expect(page.getByTestId('title')).toHaveText(/products/i);
    });
})