import { expect, test } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';

test('Measure synthetic scientific-curve digitization', async ({ browser, page }, testInfo) => {
  await page.route('**/benchmark-runner', (route) =>
    route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>PlotDigitizer benchmark</title>' })
  );
  await page.goto('/benchmark-runner');
  const results = await page.evaluate(async (modulePath) => {
    const { runBenchmark } = await import(modulePath) as typeof import('./digitization');
    return runBenchmark();
  }, '/benchmarks/digitization.ts');

  const rows = results.map(({ metrics }) => metrics);
  await Promise.all(results.map(async ({ metrics, inputs, image, reference, recovered }) => {
    const path = (name: string) => testInfo.outputPath(metrics.id, name);
    await mkdir(testInfo.outputPath(metrics.id), { recursive: true });
    await Promise.all([
      writeFile(path(`source.${metrics.format}`), Buffer.from(image.split(',')[1], 'base64')),
      writeFile(path('reference.csv'), reference),
      writeFile(path('recovered.csv'), recovered),
      writeFile(path('calibration.json'), `${JSON.stringify(inputs, null, 2)}\n`)
    ]);
  }));

  const report = {
    version: 1,
    browser: `Chromium ${browser.version()}`,
    cases: rows
  };
  const reportPath = testInfo.outputPath('report.json');
  await writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`);
  await testInfo.attach('report', { path: reportPath, contentType: 'application/json' });
  console.table(rows.map((row) => ({
    case: row.id,
    points: row.recoveredPoints,
    coverage: `${(row.coverage * 100).toFixed(1)}%`,
    nrmse: row.nrmse === null ? 'n/a' : `${(row.nrmse * 100).toFixed(2)}%`,
    traceMs: row.traceMs.toFixed(1)
  })));
  console.info(`Benchmark artifacts: ${testInfo.outputDir}`);

  expect(rows).toHaveLength(50);
  for (const row of rows.filter(({ distractor, format }) => distractor === 'none' && format === 'png')) {
    expect.soft(row.coverage, row.id).toBeGreaterThan(0.92);
    expect.soft(row.nrmse ?? Infinity, row.id).toBeLessThan(0.08);
  }
});
