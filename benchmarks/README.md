# Synthetic curve digitization benchmark

This benchmark runs the app's color-assisted tracing and coordinate conversion on 50 generated chart images. The plotted functions provide numerical reference data for stress–strain, absorption spectra, thermogravimetry and relaxation on a logarithmic time axis.

## Run locally

Use Node.js 22 and npm 10 or later.

```sh
npm ci
npx playwright install chromium
npm run benchmark
```

On a fresh Linux system, use `npx playwright install --with-deps chromium` to install the browser and required libraries.

The command runs headless Chromium and prints per-case results. It writes `report.json` and one directory per case under `benchmarks/output/`. Each case includes the exact PNG or JPEG used for that run, the 201-point reference CSV, the recovered point CSV, and the calibration and seed in JSON.

## Cases and scoring

Each of the four functions is rendered at three resolutions and two stroke widths, with and without a contrasting line crossing the target. Two extra cases cover JPEG compression and a same-color crossing. The renderer provides the exact axis calibration and a seed on the target line. The benchmark uses the app's default color tolerance, smoothing, minimum component size, and the same 63-point limit the app uses for a new 500-output-point curve.

| Metric | How it is measured |
| --- | --- |
| Coverage | Fraction of 201 reference positions reached by the trace. Values are interpolated between adjacent recovered points only when the gap is within 2.5 nominal sample intervals. |
| NRMSE | The root mean square vertical error on covered positions divided by the reference curve's Y range. A missing trace has no NRMSE. Read this alongside coverage. |
| Maximum absolute Y error | Largest vertical deviation at a covered reference position, in the original Y units. |
| Trace time | Elapsed time in Chromium for image decoding and tracing. Hardware and load affect the number. |

Tests gate the clean single-curve PNGs at more than 92% coverage and less than 8% NRMSE. Crossings and JPEGs are diagnostic cases. This benchmark measures assisted extraction from synthetic raster images with known calibration. PDF rendering, axis detection, seed selection and data from published papers are outside this measurement.

On Chromium 149, the 48 PNGs with one curve or contrasting curves reached at least 98.0% coverage, with NRMSE between 0.09% and 2.99%. The same-color crossing and compressed JPEG measured 22.91% and 37.95% NRMSE respectively. Both traces covered at least 98.0% of the reference positions, illustrating why coverage alone can miss extraction errors.

## Reproduce the bundled spectrum

The [source PNG](../public/examples/synthetic-spectrum.png) and [reference CSV](../public/examples/synthetic-spectrum-reference.csv) come from the `spectrum-640x400-2px-none-png` case. To trace it manually, use linear axes and calibrate the frame to X = 400–800 nm and Y = 0–1.2 a.u. On the original 640 × 400 image, the frame has left and right X coordinates 80 and 600 px, and bottom and top Y coordinates 344 and 40 px. Place the trace seed on the line near 480 nm and 0.7024 a.u.
