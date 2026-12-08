import { expect, test } from '@playwright/test';
import { createTwoPagePdf } from '../fixtures/pdf';

test('Web: use the bundled PDF worker and navigate between pages', async ({ page, baseURL }) => {
  await page.goto('./');
  const workerResponse = page.waitForResponse((response) =>
    /\/pdf\.worker\.min(?:-[\w-]+)?\.mjs$/.test(new URL(response.url()).pathname)
  );
  await page.locator('input[accept="image/*,.pdf"]').setInputFiles({
    name: 'two-pages.pdf',
    mimeType: 'application/pdf',
    buffer: createTwoPagePdf()
  });

  const chart = page.getByAltText('Chart');
  const worker = await workerResponse;
  expect(worker.ok()).toBe(true);
  expect(worker.url().startsWith(baseURL!)).toBe(true);
  await expect(page.getByText('1 / 2')).toBeVisible();
  await expect(chart).toHaveJSProperty('naturalWidth', 600);

  await page.getByRole('button', { name: '下一页 PDF' }).click();
  await expect(page.getByText('2 / 2')).toBeVisible();
  await expect(chart).toHaveJSProperty('naturalWidth', 720);

  await page.getByRole('button', { name: '上一页 PDF' }).click();
  await expect(page.getByText('1 / 2')).toBeVisible();
  await expect(chart).toHaveJSProperty('naturalWidth', 600);
});
