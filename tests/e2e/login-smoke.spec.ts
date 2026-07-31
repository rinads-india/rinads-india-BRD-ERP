import { expect, test } from '@playwright/test';

test('login page renders tenant-aware BRD ONE sign in', async ({ page }) => {
  await page.goto('/login');

  await expect(page.getByRole('link', { name: 'BRD ONE' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Continue to BRD ONE' })).toBeVisible();
  await expect(page.getByLabel('Tenant')).toHaveValue('BRD Group');
  await expect(page.getByLabel('Email')).toHaveValue('dealer.principal@brdgroup.in');
  await expect(page.getByRole('button', { name: /verify identity/i })).toBeVisible();
});
