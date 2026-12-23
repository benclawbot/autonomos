import { test, expect } from '@playwright/test';

test('category routes resolve the requested slug in the page, metadata, and browse link', async ({ page }) => {
  const response = await page.goto('/category/web-design');
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle('Web Design — Autonomos');
  await expect(page.getByRole('heading', { name: 'Web Design', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Browse Web Design Services' }))
    .toHaveAttribute('href', '/explore?category=web-design');
  await page.locator('a[href="/category/automation"]').click();
  await expect(page).toHaveTitle('Automation — Autonomos');
  await expect(page.getByRole('heading', { name: 'Automation', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Browse Automation Services' }))
    .toHaveAttribute('href', '/explore?category=automation');
});

test('unknown category still renders the not-found page', async ({ page }) => {
  await page.goto('/category/not-a-real-category');
  await expect(page.getByRole('heading', { name: '404' })).toBeVisible();
});
