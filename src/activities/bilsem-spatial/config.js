/**
 * @file src/activities/bilsem-spatial/config.js
 * @description BİLSEM Uzamsal Düşünme (3D Küp Sayma ve Kuş Bakışı Üstten Görünüm) soru üreticisi.
 */

export const CUBE_COLORS = [
  { id: 'blue', top: '#60A5FA', left: '#2563EB', right: '#1D4ED8' },
  { id: 'red', top: '#F87171', left: '#DC2626', right: '#B91C1C' },
  { id: 'green', top: '#4ADE80', left: '#16A34A', right: '#15803D' },
  { id: 'amber', top: '#FCD34D', left: '#D97706', right: '#B45309' },
  { id: 'purple', top: '#C084FC', left: '#9333EA', right: '#7E22CE' },
];

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

/**
 * 3D Küp Sayma için gerçekçi (arkadakiler öndekilerden kısa olmayacak şekilde) yükseklik matrisi üretir.
 */
export function createCubeCountQuestion(size = 2) {
  const maxH = size === 2 ? 3 : 3;
  const heights = Array.from({ length: size }, () => Array(size).fill(0));
  let total = 0;

  // Arka köşeden öne doğru azalan/eşit doğal bloklar oluştur (gizli alt küpler net anlaşılır)
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const limitUp = r > 0 ? heights[r - 1][c] : maxH;
      const limitLeft = c > 0 ? heights[r][c - 1] : maxH;
      const cap = Math.max(1, Math.min(limitUp, limitLeft));
      const h = r === 0 && c === 0
        ? Math.max(2, Math.floor(Math.random() * maxH) + 1)
        : Math.floor(Math.random() * (cap + 1));
      heights[r][c] = h;
      total += h;
    }
  }

  if (total < (size === 2 ? 4 : 6)) {
    heights[0][0] = 3;
    heights[0][1] = 2;
    heights[1][0] = 1;
    total = heights.flat().reduce((a, b) => a + b, 0);
  }

  // Tek renk veya katman rengiyle net 3D blok
  const layerColors = shuffle(CUBE_COLORS).slice(0, 3);
  const colorGrid = heights.map((row) =>
    row.map((h) => (h > 0 ? layerColors[(h - 1) % layerColors.length] : null))
  );

  // 4 yakın sayı seçeneği üret
  const optSet = new Set([total]);
  const deltas = shuffle([-2, -1, 1, 2, 3, -3]);
  for (const d of deltas) {
    if (total + d >= 2) optSet.add(total + d);
    if (optSet.size === 4) break;
  }

  const columnSumText = heights
    .flat()
    .filter((h) => h > 0)
    .join(' + ');

  return {
    mode: 'count',
    size,
    heights,
    colorGrid,
    total,
    explain: `Her sütundaki üst üste küplerin toplamı: ${columnSumText} = ${total} küp!`,
    options: shuffle(Array.from(optSet)).map((n) => ({
      value: n,
      isCorrect: n === total,
    })),
  };
}

/**
 * Kuş Bakışı (Üstten Görünüm): 3D renkli küp yapısının tepeden 2x2 / 3x3 haritasını bulma.
 */
export function createTopViewQuestion(size = 2) {
  const palette = shuffle(CUBE_COLORS).slice(0, 4);
  const heights = Array.from({ length: size }, () => Array(size).fill(0));
  const colorGrid = Array.from({ length: size }, () => Array(size).fill(null));

  let filledCount = 0;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const place = Math.random() < (size === 2 ? 0.85 : 0.72);
      if (place) {
        heights[r][c] = 1 + Math.floor(Math.random() * 2);
        colorGrid[r][c] = palette[Math.floor(Math.random() * palette.length)];
        filledCount++;
      }
    }
  }

  if (filledCount < size + 1) {
    heights[0][0] = 2;
    colorGrid[0][0] = palette[0];
    heights[size - 1][size - 1] = 1;
    colorGrid[size - 1][size - 1] = palette[1];
  }

  const gridKey = (g) => g.map((row) => row.map((c) => c?.id || '_').join(',')).join('|');
  const cloneGrid = (g) => g.map((row) => [...row]);

  // 3 çeldirici üret (ayna çevirme, döndürme veya 1 rengi değiştirme)
  const rotateGrid = (g) =>
    Array.from({ length: size }, (_, r) => Array.from({ length: size }, (_, c) => g[size - 1 - c][r]));
  const mirrorGrid = (g) => g.map((row) => [...row].reverse());
  const swapOneColor = (g) => {
    const copy = cloneGrid(g);
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (copy[r][c]) {
          copy[r][c] = palette.find((p) => p.id !== copy[r][c].id) || palette[0];
          return copy;
        }
      }
    }
    return copy;
  };

  const candidates = [rotateGrid(colorGrid), mirrorGrid(colorGrid), swapOneColor(colorGrid), rotateGrid(rotateGrid(colorGrid))];
  const seen = new Set([gridKey(colorGrid)]);
  const distractors = [];
  for (const cand of candidates) {
    const k = gridKey(cand);
    if (!seen.has(k)) {
      seen.add(k);
      distractors.push(cand);
    }
    if (distractors.length === 3) break;
  }

  while (distractors.length < 3) {
    const mut = swapOneColor(distractors[distractors.length - 1] || colorGrid);
    distractors.push(mut);
  }

  return {
    mode: 'topview',
    size,
    heights,
    colorGrid,
    explain: 'Tepeden (kuş bakışı) baktığımızda her sütunun en üstündeki küpün rengini görürüz!',
    options: shuffle([
      { grid: colorGrid, isCorrect: true },
      ...distractors.map((g) => ({ grid: g, isCorrect: false })),
    ]),
  };
}
