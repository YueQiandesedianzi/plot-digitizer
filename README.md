# <img src="docs/images/readme-spectrum.svg" width="100%" alt="PlotDigitizer">

**From scientific figures to structured datasets.**

Digitize curves and scatter plots from images and multi-page PDFs. Calibrate each plot, review the points you collect, and export data with its source page, series, axis settings, and quality flags.

[**Try online**](https://yueqiandesedianzi.github.io/plot-digitizer/) · [Windows v2.1.0](https://github.com/YueQiandesedianzi/plot-digitizer/releases/tag/v2.1.0) · [34-second demo](#try-a-synthetic-spectrum) · [简体中文](README.zh-CN.md)

## Try a synthetic spectrum

![Three PlotDigitizer views showing axis calibration, color-assisted tracing, and exported X/Y data for a synthetic absorption spectrum](docs/images/workflow-preview.webp)

[**Play the 34-second video (MP4)**](docs/media/plotdigitizer-demo.mp4?raw=true) · [Follow along](#digitize-a-figure)

<details open>
<summary><strong>Watch the 34-second walkthrough</strong> · Import, calibrate, trace and export</summary>

![Screen recording of a synthetic spectrum being digitized and exported in PlotDigitizer](docs/media/plotdigitizer-demo.gif)

[Original WebM file](docs/media/plotdigitizer-demo.webm)

</details>

In the browser app, choose **查看采集结果** (View digitized result) to open a finished project, or **加载合成示例** (Load synthetic example) to trace the source image. Use linear axes from 400 to 800 nm and from 0 to 1.2 absorbance. Place the trace seed on the left shoulder of the first peak, near 480 nm. Compare the 500 exported interpolation points with the analytical reference. [Guided walkthrough in Chinese](QUICKSTART.md#合成吸收光谱示例)

[Source figure](public/examples/synthetic-spectrum.png) · [Saved project](public/examples/synthetic-spectrum.plotdigitizer) · [Digitized CSV](public/examples/synthetic-spectrum-extracted.csv) · [Reference CSV](public/examples/synthetic-spectrum-reference.csv)

## Get PlotDigitizer

**Online.** Open the browser app to use the built-in example or import your own file. The interface uses Simplified Chinese. [Open PlotDigitizer](https://yueqiandesedianzi.github.io/plot-digitizer/)

**Windows 10/11 x64.** The desktop app runs offline. Download the v2.1.0 installer and compare its SHA-256 hash to the checksum file before running it. The installer is unsigned, so SmartScreen may show an unknown publisher message. [Download installer](https://github.com/YueQiandesedianzi/plot-digitizer/releases/download/v2.1.0/PlotDigitizer.Setup.2.1.0.exe) · [SHA-256 checksum](https://github.com/YueQiandesedianzi/plot-digitizer/releases/download/v2.1.0/plotdigitizer-v2.1.0-sha256.txt) · [Release notes](https://github.com/YueQiandesedianzi/plot-digitizer/releases/tag/v2.1.0)

```powershell
Get-FileHash -Algorithm SHA256 .\PlotDigitizer.Setup.2.1.0.exe
```

## Digitize a figure

1. **Import a figure.** Open a PNG, JPEG, WebP, GIF, BMP, or PDF. For a PDF, navigate to the page with the plot. Create a separate plot group for each set of axes.
2. **Calibrate.** Drag `X1`, `X2`, `Y1`, and `Y2` onto known ticks and enter their values. Choose a linear, logarithmic, or formula-based scale, then click **确认校准 & 开始采集** (Start digitizing).
3. **Collect points.** Double-click individual points or add curve control points. For color-assisted tracing, place a point on the target line, click **颜色补点** (Trace by color), and review the overlay before clicking **确认加入** (Accept points). Generate a curve with linear or cubic spline interpolation.
4. **Save and export.** Click **保存项目** (Save project) to keep the original file and calibration together. In **导出** (Export), select the current page or all digitized pages and check the items to include in CSV, XLSX, or JSON. Use **打包导出全部页数据 + 截图** to bundle checked items across pages.

Before using extracted values in your analysis, check the calibration against the original ticks and compare the extracted curve with visible peaks, crossings, or endpoints. Low contrast, similar colors, and compression can require manual corrections.

## Data and project files

| Output | Contents |
| --- | --- |
| CSV, XLSX, JSON | v2.1 long-form records with page, plot, series, axis settings, and quality flags. XLSX has `Data`, `Plots`, and `Project` sheets. |
| ZIP | v2.1 datasets, per-plot workbooks, saved screenshots, a PowerPoint summary, and a `manifest.json` file listing the contents. |
| `.plotdigitizer` | A reopenable project with the source file, calibration, and digitized points. The app verifies the embedded source’s SHA-256 hash when reopening. |

`data_type` distinguishes standalone points (`point`), curve control points (`curve_control`), and interpolated samples (`curve_interpolated`). The `outside-calibration` flag marks extrapolated points. The Windows v2.1.0 release retains `legacy-v2.0` for CSV and XLSX compatibility. [Data format and JSON Schema](docs/export-data.md)

Your browser or desktop app processes imported files locally. Browser recovery keeps the most recent unsaved snapshot in that browser's site data. Save a `.plotdigitizer` file to reopen the project on another device. Sharing the project shares the embedded source file.

## Benchmark

The benchmark measures color-assisted tracing on 50 synthetic plots with known calibration and seed points. Of these, 48 PNGs with a single curve or a crossing of contrasting colors reached at least 98.0% coverage and at most 2.99% normalized root mean square error (NRMSE). The same-color crossing and compressed JPEG had 22.91% and 37.95% NRMSE. The benchmark covers synthetic raster images. Accuracy on figures from papers depends on calibration, seed placement, and image quality. [Method and reproduction](benchmarks/README.md)

## Development

Requires Node.js 22.x and npm 10 or later. Open the local address printed by Vite.

```bash
git clone https://github.com/YueQiandesedianzi/plot-digitizer.git
cd plot-digitizer
npm ci
npm run dev
```

| Task | Command |
| --- | --- |
| Lint and type-check | `npm run lint` and `npm run typecheck` |
| Unit and integration tests | `npm test` |
| Browser end-to-end tests with Google Chrome | `npm run test:e2e` |
| Reproduce the synthetic benchmark | `npx playwright install chromium` and `npm run benchmark` |
| Build and preview the browser app | `npm run build` and `npm run preview` |
| Build and open the desktop app | `npm run build` and `npm run electron:dev` |
| Test the desktop app after building | `npm run test:electron` |
| Verify packaging without making an installer | `npm run electron:pack:check` |
| Build a Windows installer | `npm run electron:build` |

The browser build uses relative asset paths and ships its own PDF worker. The public demo serves built files from `gh-pages`. The repository also provides a manual [GitHub Pages Actions workflow](.github/workflows/pages.yml).

## Report a problem

Include your browser or Windows version, steps to reproduce the problem, and what happened. A small shareable figure or a synthetic example helps reproduce digitization issues. [Open an issue](https://github.com/YueQiandesedianzi/plot-digitizer/issues/new)

## License

[MIT](LICENSE)
