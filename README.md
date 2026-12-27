# PlotDigitizer — Scientific Plot & Curve Digitizer

![Synthetic absorption spectrum recovered from a source image with PlotDigitizer](docs/images/readme-spectrum.svg)

**Turn scientific figures into traceable, reusable research datasets.**

A local-first scientific plot digitizer for extracting curves and scatter data from images and multi-page PDFs. Export CSV, Excel (XLSX), or JSON with source pages, plot groups, series, axis settings, and quality flags.

[**Try online**](https://yueqiandesedianzi.github.io/plot-digitizer/) · [Windows v2.1.0](https://github.com/YueQiandesedianzi/plot-digitizer/releases/tag/v2.1.0) · [Quick start](#digitize-a-figure) · [Docs](QUICKSTART.md) · [简体中文](README.zh-CN.md)

## Try a synthetic spectrum

**15-second walkthrough** · Import → Calibrate → Trace and review → Export

![Short recording of axis calibration, color-assisted curve tracing, review, and data export](docs/media/plotdigitizer-quick-demo.gif)

[Full 34-second demo (GIF)](docs/media/plotdigitizer-demo.gif) · [Download full MP4](docs/media/plotdigitizer-demo.mp4?raw=true) · [Original WebM](docs/media/plotdigitizer-demo.webm) · [Example guide](QUICKSTART.md#合成吸收光谱示例)

In the online app, choose **查看采集结果** (View digitized result) to open a finished project, or **加载合成示例** (Load synthetic example) to trace the source image. Set linear axes to X = 400–800 nm and Y = 0–1.2 absorbance. Place the trace seed near 480 nm on the left shoulder of the first peak. The bundled digitized CSV contains 500 interpolated samples for comparison with the reference values used to generate the synthetic curve.

[Source figure](public/examples/synthetic-spectrum.png) · [Saved project](public/examples/synthetic-spectrum.plotdigitizer) · [Digitized CSV](public/examples/synthetic-spectrum-extracted.csv) · [Reference CSV](public/examples/synthetic-spectrum-reference.csv)

With known calibration and seed points, tracing on 48 synthetic PNGs with single curves or contrasting-color crossings had at most 2.99% NRMSE. Errors were higher for the same-color crossing and compressed JPEG. [Benchmark and its limits](#benchmark)

## Why PlotDigitizer?

- **Multi-page PDFs and multiple plots.** Navigate source pages and keep a separate plot group for each set of axes.
- **Curve digitization you can review.** Calibrate linear, logarithmic, or formula-based axes. Collect points manually or inspect color-assisted trace candidates before accepting them.
- **Traceable research data.** Keep page, plot, series, axis settings, and quality flags alongside numerical values in the export. Save the source, calibration, and digitized points in a project you can reopen.
- **Local-first processing.** Process figures in your browser or in the offline Windows desktop app.

The graph digitizer supports workflows such as extracting data from stress–strain curves, absorption spectra, thermogravimetry, and relaxation curves. The benchmark uses synthetic examples of each. The app reconstructs values from plotted figures. Keep the source figure and calibration with any values you use in quantitative research.

## Get PlotDigitizer

| Option | Start here |
| --- | --- |
| Browser | [Open the app](https://yueqiandesedianzi.github.io/plot-digitizer/). Runs directly in your browser. The interface uses Simplified Chinese. |
| Windows 10/11 x64 | [v2.1.0 installer](https://github.com/YueQiandesedianzi/plot-digitizer/releases/download/v2.1.0/PlotDigitizer.Setup.2.1.0.exe) · [SHA-256 checksum](https://github.com/YueQiandesedianzi/plot-digitizer/releases/download/v2.1.0/plotdigitizer-v2.1.0-sha256.txt) · [Release notes](https://github.com/YueQiandesedianzi/plot-digitizer/releases/tag/v2.1.0). Runs offline. |
| From source | [Development setup](#development) |

The Windows installer is unsigned, so SmartScreen may show an unknown publisher message. Compare the result below with the release checksum before running the installer.

```powershell
Get-FileHash -Algorithm SHA256 .\PlotDigitizer.Setup.2.1.0.exe
```

## Digitize a figure

1. **Import a figure.** Open a PNG, JPEG, WebP, GIF, BMP, or PDF. For a PDF, navigate to the page with the plot. Create a separate plot group for each set of axes.
2. **Calibrate.** Drag `X1`, `X2`, `Y1`, and `Y2` onto known ticks and enter their values. Choose a linear, logarithmic, or formula-based scale, then click **确认校准 & 开始采集** (Start digitizing).
3. **Trace and review.** Double-click to collect individual points or add curve control points. For color-assisted tracing, place a seed on the target line, click **颜色补点** (Trace by color), and review the overlay before clicking **确认加入** (Accept points). Use linear or cubic spline interpolation to generate sampled curves when appropriate.
4. **Save and export.** Click **保存项目** (Save project) to keep the source and calibration together. In **导出** (Export), pick the current page or all pages and check the data to include in CSV, XLSX, or JSON. Use **打包导出全部页数据 + 截图** to bundle checked items across pages.

![Actual calibration, tracing, and exported values from the synthetic absorption spectrum](docs/images/workflow-preview.webp)

Before quantitative analysis, check the calibration against the original ticks and compare the extracted curve with visible peaks, crossings, and endpoints. [Detailed quick start](QUICKSTART.md)

## Data and project files

| Output | Contents |
| --- | --- |
| CSV, Excel (XLSX), JSON | v2.1 long-form records with page, plot, series, axis settings, and quality flags. The v2.2 source adds an `Evidence` sheet alongside `Data`, `Plots`, and `Project`. |
| ZIP | v2.1 datasets, per-plot workbooks, saved screenshots, a PowerPoint summary, and a `manifest.json` file listing the contents, plus `evidence/evidence_report.json` in v2.2. |
| `.plotdigitizer` | A reopenable project with the source file, calibration, and digitized points. The app verifies the embedded source’s SHA-256 hash when reopening. |

![Data provenance from source page through plot and series to long-form rows, data types, and quality flags](docs/images/dataset-provenance.svg)

Trace a row back through its source `page`, `plot_id`, and `series_id`. The `data_type` field distinguishes standalone digitized points (`point`), curve control points (`curve_control`), and generated samples (`curve_interpolated`). The `outside-calibration` quality flag marks points outside calibration bounds. In v2.2, provenance flags distinguish manual points, curve controls, interpolated samples, and assisted-trace points; low-confidence traces are marked for review. The evidence report records calibration issues, point counts and per-plot review status without changing the canonical v2.1 columns. Windows v2.1.0 retains `legacy-v2.0` for CSV and XLSX compatibility. [Export specification](docs/export-data.md) · [JSON Schema](docs/dataset-v2.1.schema.json)

## Benchmark

The published Chromium 149 benchmark measures color-assisted tracing on 50 synthetic raster plots with known calibration and seed points. NRMSE is the normalized root mean square error on covered positions.

| Cases | Coverage | NRMSE |
| --- | --- | --- |
| 48 PNGs with one curve or a contrasting-color crossing | ≥98.0% | 0.09–2.99% |
| Same-color crossing | ≥98.0% | 22.91% |
| Compressed JPEG | ≥98.0% | 37.95% |

High coverage can coexist with a poor trace. The benchmark measures assisted tracing on synthetic figures. Its scope excludes PDF rendering, axis detection, seed selection, and published figures. After installing dependencies and Playwright Chromium, run `npm run benchmark` to reproduce it. [Methods, fixtures, and metrics](benchmarks/README.md)

## Data handling and limitations

Imported files are processed locally in the browser or desktop app. Browser recovery keeps the most recent unsaved snapshot in that browser's site data. A saved `.plotdigitizer` file embeds the source, so only share a project if you can share the original figure or PDF.

Low contrast, similar colors, overlapping curves, JPEG compression, and inaccurate calibration can cause errors. Inspect recovered values before training models or reporting scientific conclusions.

## Development

Requires Node.js 22.x and npm 10 or later.

```bash
git clone https://github.com/YueQiandesedianzi/plot-digitizer.git
cd plot-digitizer
npm ci
npm run dev
```

Open the local address printed by Vite.

<details>
<summary>Tests, benchmark, and build commands</summary>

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

</details>

## Report a problem

Include your browser or Windows version, steps to reproduce the problem, and what happened. A small shareable figure or a synthetic example helps reproduce digitization issues. [Open an issue](https://github.com/YueQiandesedianzi/plot-digitizer/issues/new) · [Changelog](CHANGELOG.md)

## License

[MIT](LICENSE). If PlotDigitizer helps your research, consider starring the repository or sharing a reproducible example.
