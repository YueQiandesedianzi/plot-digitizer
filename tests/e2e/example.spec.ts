import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

test('Web: load the synthetic spectrum in the calibration workspace', async ({ page, baseURL }) => {
  await page.goto('./');
  await expect(page.getByRole('heading', { name: /把科研图表转成\s*结构化数据/ })).toBeVisible();
  await expect(page.getByAltText(/合成吸收光谱原图/)).toHaveJSProperty('naturalWidth', 640);
  const exampleUrl = new URL('examples/synthetic-spectrum.png', baseURL).href;
  const exampleResponse = page.waitForResponse(
    (response) => response.url() === exampleUrl && response.request().resourceType() === 'fetch'
  );
  await page.getByRole('button', { name: '加载合成示例' }).click();
  expect((await exampleResponse).ok()).toBe(true);
  await expect(page.getByAltText('Chart')).toHaveJSProperty('naturalWidth', 640);
  await expect(page.getByRole('button', { name: '确认校准 & 开始采集' })).toBeVisible();
});

test('Web: open the completed example from the narrow welcome layout', async ({ page, baseURL }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  const welcome = page.getByRole('main');
  await expect(welcome).toBeVisible();
  expect(await welcome.evaluate((node) => node.scrollWidth)).toBe(390);
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('link', { name: '下载结果 CSV' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('synthetic-spectrum-extracted.csv');
  expect(await readFile((await download.path())!, 'utf8')).toContain('schema_version,page,plot_id');

  const projectUrl = new URL('examples/synthetic-spectrum.plotdigitizer', baseURL).href;
  const projectResponse = page.waitForResponse(projectUrl);
  await page.getByRole('button', { name: '查看采集结果' }).click();
  expect((await projectResponse).ok()).toBe(true);
  await expect(page.getByAltText('Chart')).toHaveJSProperty('naturalWidth', 640);
  await expect(page.getByRole('button', { name: '导出', exact: true })).toBeVisible();
});
