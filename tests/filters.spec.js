import { test, expect } from "./fixtures/auth.fixture";
import { sortingCases } from "./config/sorting.config";

test.describe('filters', () => {
    for (const sortingCase of sortingCases) {
        test(`should sort products by ${sortingCase.name}`, async ({ authenticatedPage }) => {
            await authenticatedPage.getByTestId('product-sort-container').selectOption(sortingCase.option);

            await expect(authenticatedPage.getByTestId('inventory-item-name').first()).toHaveText(sortingCase.first);
            await expect(authenticatedPage.getByTestId('inventory-item-name').last()).toHaveText(sortingCase.last);
        });
    }
});


