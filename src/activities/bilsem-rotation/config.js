/**
 * @file src/activities/bilsem-rotation/config.js
 * @description BİLSEM Döndürme (90°/180°) ve Ayna Simetrisi (2.-3. Sınıf) bulmaca üreticisi.
 */

const PALETTES = [
  { a: '#3B82F6', aDark: '#1D4ED8', b: '#F59E0B', bDark: '#B45309' },
  { a: '#22C55E', aDark: '#15803D', b: '#EF4444', bDark: '#B91C1C' },
  { a: '#8B5CF6', aDark: '#6D28D9', b: '#06B6D4', bDark: '#0E7490' },
  { a: '#EC4899', aDark: '#BE185D', b: '#FACC15', bDark: '#CA8A04' },
];

// 3x3 asimetrik 2 renkli şekiller (0=boş, 1=ana renk, 2=vurgu rengi)
const BASE_GRIDS = [
  [[2, 0, 0], [1, 0, 0], [1, 1, 0]],
  [[0, 2, 1], [0, 1, 0], [1, 1, 0]],
  [[2, 1, 0], [1, 1, 0], [1, 0, 0]],
  [[1, 2, 0], [0, 1, 0], [0, 1, 1]],
  [[0, 1, 2], [1, 1, 0], [1, 0, 0]],
  [[2, 0, 0], [1, 1, 1], [0, 0, 1]],
];

function rotateCW(grid) {
  return [0, 1, 2].map((r) => [0, 1, 2].map((c) => grid[2 - c][r]));
}

function rotateTimes(grid, n) {
  let g = grid;
  const times = ((n % 4) + 4) % 4;
  for (let i = 0; i < times; i++) g = rotateCW(g);
  return g;
}

function mirrorH(grid) {
  return grid.map((row) => [...row].reverse());
}

function mirrorV(grid) {
  return [...grid].reverse().map((row) => [...row]);
}

function gridKey(g) {
  return g.map((r) => r.join('')).join('|');
}

function buildOptions(answerGrid, pool) {
  const seen = new Set([gridKey(answerGrid)]);
  const distractors = [];
  for (const cand of pool) {
    const k = gridKey(cand);
    if (!seen.has(k)) {
      seen.add(k);
      distractors.push(cand);
    }
    if (distractors.length === 3) break;
  }
  return [
    { grid: answerGrid, isCorrect: true },
    ...distractors.map((g) => ({ grid: g, isCorrect: false })),
  ].sort(() => Math.random() - 0.5);
}

export function createRotationQuestion(mode = 'rotate') {
  const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];
  const base = rotateTimes(
    BASE_GRIDS[Math.floor(Math.random() * BASE_GRIDS.length)],
    Math.floor(Math.random() * 4)
  );

  if (mode === 'mirror') {
    const isHorizontalAxis = Math.random() < 0.4;
    const answer = isHorizontalAxis ? mirrorV(base) : mirrorH(base);
    const pool = [
      base,
      isHorizontalAxis ? mirrorH(base) : mirrorV(base),
      rotateTimes(base, 1),
      rotateTimes(base, 2),
      rotateTimes(base, 3),
    ];

    return {
      mode: 'mirror',
      axis: isHorizontalAxis ? 'horizontal' : 'vertical',
      prompt: isHorizontalAxis
        ? '🪞 Şeklin Aşağıdaki Yatay Aynadaki Yansıması Hangisi?'
        : '🪞 Şeklin Yandaki Dikey Aynadaki Yansıması Hangisi?',
      transformCss: isHorizontalAxis ? 'scaleY(-1)' : 'scaleX(-1)',
      sourceGrid: base,
      palette,
      options: buildOptions(answer, pool),
    };
  }

  const ops = [
    { label: '↻ Sağa 90° (Çeyrek Tur)', steps: 1, css: 'rotate(90deg)' },
    { label: '↺ Sola 90° (Çeyrek Tur)', steps: 3, css: 'rotate(-90deg)' },
    { label: '🔄 180° (Tam Ters)', steps: 2, css: 'rotate(180deg)' },
  ];
  const op = ops[Math.floor(Math.random() * ops.length)];
  const answer = rotateTimes(base, op.steps);
  const pool = [
    base,
    rotateTimes(base, 1),
    rotateTimes(base, 2),
    rotateTimes(base, 3),
    mirrorH(answer),
    mirrorV(answer),
  ];

  return {
    mode: 'rotate',
    opLabel: op.label,
    prompt: `Şekli ${op.label} Döndürürsek Hangisi Oluşur?`,
    transformCss: op.css,
    sourceGrid: base,
    palette,
    options: buildOptions(answer, pool),
  };
}
