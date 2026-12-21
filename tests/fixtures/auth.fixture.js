import { test as base, expect } from '@playwright/test';
import { USERS } from '../config/users.confing';

export const test = base.extend({
    authenticatedPage: async ({page}, use) => {
        await page.goto('/');

        await page.getByPlaceholder(/username/i).fill(USERS.standard.username);
        await page.getByPlaceholder(/password/i).fill(USERS.standard.password);

        await page.getByRole('button', { name: /login/i }).click();

        await page.waitForURL('**/inventory.html');

        await use(page)
    },
});

export { expect };