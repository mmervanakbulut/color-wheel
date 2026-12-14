/**
 * @file src/activities/bilsem-matrix/config.js
 * @description BİLSEM Görsel Matrisler (2x2 Şekil İlişkisi ve 3x3 Raven Matrisi) soru üreticisi.
 */

const COLORS = [
  { id: 'red', name: 'Kırmızı', hex: '#EF4444', dark: '#B91C1C' },
  { id: 'blue', name: 'Mavi', hex: '#3B82F6', dark: '#1D4ED8' },
  { id: 'green', name: 'Yeşil', hex: '#22C55E', dark: '#15803D' },
  { id: 'amber', name: 'Sarı', hex: '#F59E0B', dark: '#B45309' },
  { id: 'purple', name: 'Mor', hex: '#8B5CF6', dark: '#6D28D9' },
];

const SHAPES = ['circle', 'square', 'triangle', 'diamond'];

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function cellKey(cell) {
  return `${cell.shape}-${cell.color.id}-${cell.dots}-${cell.hollow}-${cell.size}-${cell.rot}`;
}

function buildOptions(answer, candidates) {
  const seen = new Set([cellKey(answer)]);
  const distractors = [];
  for (const cand of candidates) {
    const k = cellKey(cand);
    if (!seen.has(k)) {
      seen.add(k);
      distractors.push(cand);
    }
    if (distractors.length === 3) break;
  }
  return shuffle([
    { ...answer, isCorrect: true },
    ...distractors.map((d) => ({ ...d, isCorrect: false })),
  ]);
}

/**
 * 2. Sınıf: 2x2 Şekil İlişkisi / Analoji Matrisi
 */
export function createMatrix2x2() {
  const cols = shuffle(COLORS);
  const sh = shuffle(SHAPES);
  const variant = Math.floor(Math.random() * 4);

  let cells;
  let ruleHint;

  if (variant === 0) {
    // Satır: renk sabit, şekil A -> şekil B
    cells = [
      { shape: sh[0], color: cols[0], dots: 0, hollow: false, size: 'lg', rot: 0 },
      { shape: sh[1], color: cols[0], dots: 0, hollow: false, size: 'lg', rot: 0 },
      { shape: sh[0], color: cols[1], dots: 0, hollow: false, size: 'lg', rot: 0 },
      { shape: sh[1], color: cols[1], dots: 0, hollow: false, size: 'lg', rot: 0 },
    ];
    ruleHint = 'Her satırda renk aynı kalıyor, soldaki şekil sağdaki şekle dönüşüyor!';
  } else if (variant === 1) {
    // Satır: şekil aynı, içi dolu -> içi boş
    cells = [
      { shape: sh[0], color: cols[0], dots: 0, hollow: false, size: 'lg', rot: 0 },
      { shape: sh[0], color: cols[0], dots: 0, hollow: true, size: 'lg', rot: 0 },
      { shape: sh[1], color: cols[1], dots: 0, hollow: false, size: 'lg', rot: 0 },
      { shape: sh[1], color: cols[1], dots: 0, hollow: true, size: 'lg', rot: 0 },
    ];
    ruleHint = 'Soldaki şeklin içi dolu, sağa geçince aynı rengin içi boş hali oluyor!';
  } else if (variant === 2) {
    // Satır: büyük -> küçük + nokta 1 -> 2
    cells = [
      { shape: sh[0], color: cols[0], dots: 1, hollow: false, size: 'lg', rot: 0 },
      { shape: sh[0], color: cols[0], dots: 2, hollow: false, size: 'sm', rot: 0 },
      { shape: sh[1], color: cols[1], dots: 1, hollow: false, size: 'lg', rot: 0 },
      { shape: sh[1], color: cols[1], dots: 2, hollow: false, size: 'sm', rot: 0 },
    ];
    ruleHint = 'Sağa geçince şekil küçülüyor ve içindeki nokta sayısı 1’den 2’ye çıkıyor!';
  } else {
    // Satır: ok/üçgen 90 derece sağa dönüyor ve renk değişiyor
    cells = [
      { shape: 'arrow', color: cols[0], dots: 0, hollow: false, size: 'lg', rot: 0 },
      { shape: 'arrow', color: cols[1], dots: 0, hollow: false, size: 'lg', rot: 90 },
      { shape: 'arrow', color: cols[0], dots: 0, hollow: false, size: 'lg', rot: 180 },
      { shape: 'arrow', color: cols[1], dots: 0, hollow: false, size: 'lg', rot: 270 },
    ];
    ruleHint = 'Sağa geçince ok 90° saat yönünde dönüyor ve ikinci renge geçiyor!';
  }

  const answer = cells[3];
  const candidates = [
    { ...answer, color: cols[0] },
    { ...answer, shape: sh[0] },
    { ...answer, hollow: !answer.hollow },
    { ...answer, dots: answer.dots === 2 ? 1 : 2 },
    { ...answer, size: answer.size === 'sm' ? 'lg' : 'sm' },
    { ...answer, rot: (answer.rot + 90) % 360 },
    { ...answer, color: cols[2], shape: sh[2] },
  ];

  return {
    gridSize: 2,
    cells,
    answer,
    options: buildOptions(answer, candidates),
    ruleHint,
  };
}

/**
 * 3. Sınıf: 3x3 Raven Matrisi (Çok kurallı Latin Karesi + sayı/dönme)
 */
export function createMatrix3x3() {
  const cols = shuffle(COLORS).slice(0, 3);
  const sh = shuffle(SHAPES).slice(0, 3);
  const variant = Math.floor(Math.random() * 3);

  const cells = [];
  let ruleHint = '';

  if (variant === 0) {
    // Her satır ve sütunda 3 şekil ve 3 renk tam birer kez!
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        cells.push({
          shape: sh[(r + c) % 3],
          color: cols[(r + 2 * c) % 3],
          dots: 0,
          hollow: false,
          size: 'lg',
          rot: 0,
        });
      }
    }
    ruleHint = 'Her satırda ve sütunda 3 farklı şekil ile 3 farklı renk tam birer kez bulunmalı!';
  } else if (variant === 1) {
    // Satır: şekil sabit + nokta sayısı 1 -> 2 -> 3, Sütun: renk sabit
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        cells.push({
          shape: sh[r],
          color: cols[c],
          dots: c + 1,
          hollow: false,
          size: 'lg',
          rot: 0,
        });
      }
    }
    ruleHint = 'Satır boyunca şekil aynı, sütunda renk aynı; nokta sayısı soldan sağa 1 ➔ 2 ➔ 3 artıyor!';
  } else {
    // Her satırda ok 90° saat yönünde dönüyor, her satır kendi renginde, nokta sayısı satıra göre 1-2-3
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        cells.push({
          shape: 'arrow',
          color: cols[(r + c) % 3],
          dots: r + 1,
          hollow: false,
          size: 'lg',
          rot: (r * 90 + c * 90) % 360,
        });
      }
    }
    ruleHint = 'Ok her adımda 90° dönüyor, her satırda 3 farklı renk var ve alt satırda 3 nokta olmalı!';
  }

  const answer = cells[8];
  const candidates = [
    { ...answer, color: cols[0] },
    { ...answer, color: cols[1] },
    { ...answer, shape: sh[0] },
    { ...answer, shape: sh[1] },
    { ...answer, dots: answer.dots === 3 ? 2 : 3 },
    { ...answer, rot: (answer.rot + 90) % 360 },
    { ...answer, rot: (answer.rot + 180) % 360 },
  ];

  return {
    gridSize: 3,
    cells,
    answer,
    options: buildOptions(answer, candidates),
    ruleHint,
  };
}
