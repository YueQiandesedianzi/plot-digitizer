# PlotDigitizer

**From scientific figures to structured datasets.**

Recover numerical data from plots in images and multi-page PDFs. Each exported row retains its page, plot, series, axis settings, and quality flags. Source figures are processed on your device.

[**Try online**](https://yueqiandesedianzi.github.io/plot-digitizer/) · [Windows download](https://github.com/YueQiandesedianzi/plot-digitizer/releases/latest) · [Quick start](#try-a-synthetic-spectrum) · [简体中文](README.zh-CN.md)

## Try a synthetic spectrum

![PlotDigitizer previewing a color-assisted trace on a synthetic absorption spectrum](docs/images/synthetic-spectrum-workbench.png)

In the browser app, choose **查看采集结果** (View digitized result) to inspect the finished project, or **加载合成示例** (Load synthetic example) to calibrate and trace the figure yourself. The example exports 500 interpolated values that you can compare with the analytical reference. [Guided walkthrough in Chinese](QUICKSTART.md#合成吸收光谱示例)

[Source figure](public/examples/synthetic-spectrum.png) · [Saved project](public/examples/synthetic-spectrum.plotdigitizer) · [Digitized CSV](public/examples/synthetic-spectrum-extracted.csv) · [Reference CSV](public/examples/synthetic-spectrum-reference.csv)

## Get PlotDigitizer

**Windows 10/11 x64.** Download the installer and its SHA-256 checksum from GitHub Releases. The installer is unsigned and Windows SmartScreen may show an unknown publisher message. This README describes the current source checkout. Check the release notes for the installer’s feature set. [Latest Windows release](https://github.com/YueQiandesedianzi/plot-digitizer/releases/latest)

**Browser from source.** Requires Node.js 22.x and npm 10 or later. Open the local URL printed by Vite. The interface uses Simplified Chinese.

```bash
git clone https://github.com/YueQiandesedianzi/plot-digitizer.git
cd plot-digitizer
npm ci
npm run dev
```

## From source figure to export

1. Import a PNG, JPEG, WebP, GIF, BMP, or PDF and choose the page to digitize.
2. Align the calibration guides to known axis values. Each plot has its own linear, logarithmic, or formula-based scale.
3. Collect individual points or add curve control points. Seed color-assisted tracing with a point on the target curve, then inspect its candidate overlay before accepting points. Use linear or cubic spline interpolation to reconstruct a curve.
4. Save a self-contained `.plotdigitizer` file for reopening with its source and calibration. The app checks the source file’s SHA-256 and can recover local work through IndexedDB.
5. Select pages, plots, and series to export. Check the calibration and the reconstructed values against visible ticks and features before using them in analysis. Poor contrast, crossings, and compression can require manual correction.

The [v2.1 data format](docs/export-data.md) distinguishes discrete points (`point`), curve control points (`curve_control`), and interpolated estimates (`curve_interpolated`). Data outside the calibration guides can carry the `outside-calibration` flag. Export long-form CSV or JSON, an Excel workbook, or a ZIP with canonical datasets, per-plot workbooks, saved figure screenshots, a PowerPoint summary, and a manifest. The workbook includes `Data`, `Plots`, and `Project` sheets.

## Benchmark

The [synthetic benchmark](benchmarks/README.md) exercises the existing color-assisted tracer against known curves. Run it from the checkout following the browser setup above.

```bash
npx playwright install chromium
npm run benchmark
```

## Development

| Task | Command |
| --- | --- |
| Lint and type-check | `npm run lint` and `npm run typecheck` |
| Unit and integration tests | `npm test` |
| Browser end-to-end tests with Google Chrome | `npm run test:e2e` |
| Build and preview the browser app | `npm run build` and `npm run preview` |
| Build and open the desktop app | `npm run build` and `npm run electron:dev` |
| Test the desktop app after building | `npm run test:electron` |
| Verify packaging without making an installer | `npm run electron:pack:check` |
| Build a Windows installer | `npm run electron:build` |

The browser build uses relative asset paths and ships its own PDF worker. The public demo serves the built files from the `gh-pages` branch. To publish updates through Actions, select **GitHub Actions** under **Settings → Pages → Build and deployment**, then run **Deploy web app to GitHub Pages** from the default branch.

## License

[MIT](LICENSE)
