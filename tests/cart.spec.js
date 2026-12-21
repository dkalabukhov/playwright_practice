import { test, expect } from "./fixtures/auth.fixture";

test.describe('cart', () => {
    test('adding and removing items', async ({ authenticatedPage }) => {
        await authenticatedPage.getByTestId('add-to-cart-sauce-labs-backpack').click();
        
        await authenticatedPage.getByTestId('add-to-cart-sauce-labs-bike-light').click();

        await authenticatedPage.getByTestId('shopping-cart-link').click();

        await authenticatedPage.waitForURL('**/cart.html');

        await expect(authenticatedPage.getByText('Sauce Labs Backpack')).toBeVisible();
        await expect(authenticatedPage.getByText('Sauce Labs Bike Light')).toBeVisible();

        await authenticatedPage.getByTestId('remove-sauce-labs-backpack').click();
        await expect(authenticatedPage.getByText('Sauce Labs Backpack')).not.toBeVisible();

        await authenticatedPage.getByTestId('remove-sauce-labs-bike-light').click();
        await expect(authenticatedPage.getByText('Sauce Labs Bike Light')).not.toBeVisible();
    });

    test('checkout', async ({ authenticatedPage }) => {
        await authenticatedPage.goto('https://www.saucedemo.com/');

        await authenticatedPage.getByPlaceholder(/username/i).fill('standard_user');
        await authenticatedPage.getByPlaceholder(/password/i).fill('secret_sauce');

        await authenticatedPage.getByRole('button', { name: /login/i }).click();

        await authenticatedPage.waitForURL('**/inventory.html');

        await authenticatedPage.getByTestId('add-to-cart-sauce-labs-backpack').click();
        
        await authenticatedPage.getByTestId('add-to-cart-sauce-labs-bike-light').click();

        await authenticatedPage.getByTestId('shopping-cart-link').click();

        await authenticatedPage.waitForURL('**/cart.html');

        await authenticatedPage.getByTestId('checkout').click();
        
        await authenticatedPage.waitForURL('**/checkout-step-one.html');

        await authenticatedPage.getByTestId('firstName').fill('John');
        await authenticatedPage.getByTestId('lastName').fill('Doe');
        await authenticatedPage.getByTestId('postalCode').fill('54950');

        await authenticatedPage.getByTestId('continue').click();

        await authenticatedPage.waitForURL('**/checkout-step-two.html');

        await expect(authenticatedPage.getByTestId('title')).toHaveText('Checkout: Overview');
        await expect(authenticatedPage.getByTestId('subtotal-label')).toHaveText('Item total: $39.98');
        
        await authenticatedPage.getByTestId('finish').click();

        await authenticatedPage.waitForURL('**/checkout-complete.html');
        await expect(authenticatedPage.getByTestId('title')).toHaveText('Checkout: Complete!');
    });
});