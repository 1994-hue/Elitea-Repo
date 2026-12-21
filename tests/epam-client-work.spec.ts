import { test, expect } from '@playwright/test';

test('navigate from Services to Client Work', async ({ page }) => {
  await page.goto('https://www.epam.com/');

  const header = page.getByRole('banner');
  await header.getByRole('link', { name: 'Services', exact: true }).click();
  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  await expect(
    page.getByText('Client Work', { exact: true }).first(),
  ).toBeVisible();
});
