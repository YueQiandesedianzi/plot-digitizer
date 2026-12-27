const gaussian = (value: number, center: number, width: number) =>
  Math.exp(-(((value - center) / width) ** 2));

interface CurveShape {
  name: string;
  xLabel: string;
  yLabel: string;
  xMin: number;
  xMax: number;
  yMax: number;
  xScale: 'linear' | 'log10';
  yAt: (xFraction: number) => number;
}

const shapes: CurveShape[] = [
  {
    name: 'stress-strain', xLabel: 'Strain (%)', yLabel: 'Stress (MPa)',
    xMin: 0, xMax: 8, yMax: 80, xScale: 'linear',
    yAt: (t) => 5 + 31 * (1 - Math.exp(-t / 0.075)) + 38 * t ** 2
  },
  {
    name: 'spectrum', xLabel: 'Wavelength (nm)', yLabel: 'Absorbance (a.u.)',
    xMin: 400, xMax: 800, yMax: 1.2, xScale: 'linear',
    yAt: (t) => 0.12 + 0.62 * gaussian(t, 0.22, 0.08)
      + 0.35 * gaussian(t, 0.52, 0.045) + 0.84 * gaussian(t, 0.75, 0.09)
  },
  {
    name: 'thermal-decomposition', xLabel: 'Temperature (°C)', yLabel: 'Mass (%)',
    xMin: 0, xMax: 800, yMax: 100, xScale: 'linear',
    yAt: (t) => 97 - 60 / (1 + Math.exp(-(t - 0.48) / 0.035))
      - 21 / (1 + Math.exp(-(t - 0.68) / 0.022))
  },
  {
    name: 'relaxation', xLabel: 'Time (s, log scale)', yLabel: 'Relaxation modulus (MPa)',
    xMin: 0.01, xMax: 100, yMax: 20, xScale: 'log10',
    yAt: (t) => 2 + 16 * Math.exp(-0.9 * Math.sqrt(10 ** (-2 + 4 * t)))
  }
];

const sizes = [[320, 200], [640, 400], [960, 600]];
type Distractor = 'none' | 'crossing' | 'same-color';

interface FixtureOptions {
  width: number;
  height: number;
  lineWidth: number;
  distractor: Distractor;
  format: 'png' | 'jpeg';
}

function createFixture(shape: CurveShape, options: FixtureOptions) {
  const { width, height, lineWidth, distractor, format } = options;
  const id = `${shape.name}-${width}x${height}-${lineWidth}px-${distractor}-${format}`;
  return { id, shape, ...options };
}

export type Fixture = ReturnType<typeof createFixture>;

export const fixtures: Fixture[] = shapes.flatMap((shape) =>
  sizes.flatMap(([width, height]) =>
    [2, 4].flatMap((lineWidth) =>
      (['none', 'crossing'] as const).map((distractor) =>
        createFixture(shape, { width, height, lineWidth, distractor, format: 'png' })
      )
    )
  )
);

fixtures.push(
  createFixture(shapes[1], {
    width: 320, height: 200, lineWidth: 2, distractor: 'crossing', format: 'jpeg'
  }),
  createFixture(shapes[0], {
    width: 640, height: 400, lineWidth: 2, distractor: 'same-color', format: 'png'
  })
);

export const SAMPLE_START = 0.04;
export const SAMPLE_END = 0.96;
export const TARGET_POINT_LIMIT = 63;

export function xAt(shape: CurveShape, fraction: number) {
  return shape.xScale === 'log10'
    ? shape.xMin * (shape.xMax / shape.xMin) ** fraction
    : shape.xMin + fraction * (shape.xMax - shape.xMin);
}

export function xFraction(shape: CurveShape, xValue: number) {
  return shape.xScale === 'log10'
    ? Math.log(xValue / shape.xMin) / Math.log(shape.xMax / shape.xMin)
    : (xValue - shape.xMin) / (shape.xMax - shape.xMin);
}

export function renderFixture(fixture: Fixture) {
  const { shape, width, height, lineWidth, distractor, format } = fixture;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Chromium Canvas 2D is unavailable');

  const left = width * 0.125;
  const right = width * 0.9375;
  const top = height * 0.10;
  const bottom = height * 0.86;
  const xPixel = (fraction: number) => left + (right - left) * fraction;
  const yPixel = (value: number) => bottom - (bottom - top) * (value / shape.yMax);

  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, width, height);
  context.lineWidth = 1;
  context.font = `${width / 55}px sans-serif`;
  context.fillStyle = '#303941';
  context.strokeStyle = '#e1e7ed';
  for (let index = 0; index <= 4; index++) {
    const fraction = index / 4;
    const x = xPixel(fraction);
    const y = yPixel(fraction * shape.yMax);
    context.beginPath();
    context.moveTo(x, bottom);
    context.lineTo(x, top);
    context.moveTo(left, y);
    context.lineTo(right, y);
    context.stroke();
    context.textAlign = 'center';
    context.fillText(String(Number(xAt(shape, fraction).toPrecision(4))), x, bottom + height * 0.045);
    context.textAlign = 'right';
    context.fillText(String(Number((fraction * shape.yMax).toPrecision(4))),
      left - width * 0.012, y + height * 0.009);
  }

  context.strokeStyle = '#303941';
  context.strokeRect(left, top, right - left, bottom - top);
  context.textAlign = 'center';
  context.fillText(shape.xLabel, (left + right) / 2, height * 0.96);
  context.save();
  context.translate(width * 0.033, (top + bottom) / 2);
  context.rotate(-Math.PI / 2);
  context.fillText(shape.yLabel, 0, 0);
  context.restore();

  const primary = '#1b67a5';
  const drawCurve = (color: string, yAt: CurveShape['yAt']) => {
    context.strokeStyle = color;
    context.lineWidth = lineWidth;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.beginPath();
    context.moveTo(xPixel(SAMPLE_START), yPixel(yAt(SAMPLE_START)));
    for (let index = 1; index <= width; index++) {
      const t = SAMPLE_START + (SAMPLE_END - SAMPLE_START) * (index / width);
      context.lineTo(xPixel(t), yPixel(yAt(t)));
    }
    context.stroke();
  };

  // Draw the target last so the contrasting crossing is visible without erasing target pixels.
  if (distractor !== 'none') {
    drawCurve(distractor === 'same-color' ? primary : '#b2562d',
      (t) => shape.yMax * (0.76 - 0.58 * t));
  }
  drawCurve(primary, shape.yAt);

  const seedFraction = 0.20;
  return {
    image: canvas.toDataURL(`image/${format}`, 0.45),
    calibration: {
      calibrationLines: { x1: 12.5, x2: 93.75, y1: 86, y2: 10 },
      calibrationValues: { x1: shape.xMin, x2: shape.xMax, y1: 0, y2: shape.yMax },
      axisScales: { x: shape.xScale, y: 'linear' as const },
      imageData: { naturalWidth: width, naturalHeight: height }
    },
    seed: {
      screenX: (xPixel(seedFraction) / width) * 100,
      screenY: (yPixel(shape.yAt(seedFraction)) / height) * 100
    }
  };
}
