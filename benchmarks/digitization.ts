import { traceCurveBySeedColor } from '../src/utils/autoTrace';
import { calculateRealValue } from '../src/utils/coordinate';
import {
  fixtures, renderFixture, SAMPLE_END, SAMPLE_START, TARGET_POINT_LIMIT, xAt, xFraction
} from './fixtures';

const REFERENCE_POINT_COUNT = 201;
const MAX_SAMPLE_GAP = 2.5 / TARGET_POINT_LIMIT;

type Point = { x: number; y: number };

export async function runBenchmark() {
  const results = [];
  for (const fixture of fixtures) {
    const { id, shape, width, height, lineWidth, distractor, format } = fixture;
    const { image, calibration, seed } = renderFixture(fixture);
    const reference = Array.from({ length: REFERENCE_POINT_COUNT }, (_, index) => {
      const t = SAMPLE_START + (SAMPLE_END - SAMPLE_START) * (index / (REFERENCE_POINT_COUNT - 1));
      return { x: xAt(shape, t), y: shape.yAt(t), fraction: t };
    });

    const started = performance.now();
    const trace = await traceCurveBySeedColor(image, {
      calibrationLines: calibration.calibrationLines,
      seed,
      maxPoints: TARGET_POINT_LIMIT
    });
    const traceMs = performance.now() - started;

    const recovered = trace.points.map((point) => {
      const coordinate = calculateRealValue({ ...calibration, ...point });
      if (!coordinate.ok) throw new Error(`Invalid calibration for ${id}`);
      return { x: coordinate.realX, y: coordinate.realY };
    });
    // Compare at fixed reference positions in chart space, including on logarithmic X axes.
    const samples = recovered.map((point) => ({
      ...point,
      fraction: xFraction(shape, point.x)
    }));
    const errors = reference.flatMap(({ fraction, y }) => {
      const nextIndex = samples.findIndex((point) => point.fraction >= fraction);
      if (nextIndex < 0) return [];

      const right = samples[nextIndex];
      if (Math.abs(right.fraction - fraction) < 1e-12) return [right.y - y];
      if (nextIndex === 0) return [];

      const left = samples[nextIndex - 1];
      const gap = right.fraction - left.fraction;
      if (gap > MAX_SAMPLE_GAP) return [];

      const ratio = (fraction - left.fraction) / gap;
      return [left.y + ratio * (right.y - left.y) - y];
    });
    const referenceY = reference.map((point) => point.y);
    const yRange = Math.max(...referenceY) - Math.min(...referenceY);
    const squaredError = errors.reduce((sum, error) => sum + error ** 2, 0);
    const nrmse = errors.length ? Math.sqrt(squaredError / errors.length) / yRange : null;

    results.push({
      metrics: {
        id,
        shape: shape.name,
        width,
        height,
        lineWidth,
        distractor,
        format,
        xScale: shape.xScale,
        referencePoints: reference.length,
        recoveredPoints: recovered.length,
        coverage: errors.length / reference.length,
        nrmse,
        maxAbsoluteYError: errors.length ? Math.max(...errors.map(Math.abs)) : null,
        traceMs
      },
      inputs: { calibration, seed, axisLabels: { x: shape.xLabel, y: shape.yLabel } },
      image,
      reference: toCsv(reference),
      recovered: toCsv(recovered)
    });
  }
  return results;
}

function toCsv(points: Point[]) {
  return ['x,y', ...points.map((point) => `${point.x},${point.y}`), ''].join('\n');
}
