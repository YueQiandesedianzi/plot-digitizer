import { _electron as electron, expect, test } from '@playwright/test';
import { createTwoPagePdf } from '../fixtures/pdf';

test('Electron: render and navigate a multi-page PDF from the packaged assets', async ({}, testInfo) => {
  const application = await electron.launch({
    args: ['.', `--user-data-dir=${testInfo.outputPath('profile')}`],
    env: { ...process.env, PLOT_DIGITIZER_E2E: '1', NODE_ENV: 'production' }
  });

  try {
    const page = await application.firstWindow();
    expect(new URL(page.url()).protocol).toBe('file:');
    await page.locator('input[accept="image/*,.pdf"]').setInputFiles({
      name: 'two-pages.pdf',
      mimeType: 'application/pdf',
      buffer: createTwoPagePdf()
    });

    const chart = page.getByAltText('Chart');
    await expect(page.getByText('1 / 2')).toBeVisible();
    await expect(chart).toHaveJSProperty('naturalWidth', 600);
    await page.getByRole('button', { name: '下一页 PDF' }).click();
    await expect(page.getByText('2 / 2')).toBeVisible();
    await expect(chart).toHaveJSProperty('naturalWidth', 720);

    page.once('dialog', (dialog) => dialog.accept());
    await page.getByRole('button', { name: '重置' }).click();
    await expect(page.getByText('请先导入图片或 PDF')).toBeVisible();
  } finally {
    await application.close();
  }
});
